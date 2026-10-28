import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import mongoose from 'mongoose';
import connectToDatabase from '@/lib/db';
import { authOptions } from '@/lib/auth';
import Order from '@/models/Order';
import Product, { IProduct } from '@/models/Product';
import { checkRateLimit } from '@/lib/rate-limiter';

const MAX_ITEMS_COUNT = 50;
const MAX_ITEM_QUANTITY = 100;

interface AuthUser {
  id?: string;
  role?: string;
  email?: string | null;
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userObj = session.user as AuthUser;
    const customerId = userObj.id || userObj.email;
    if (!customerId) {
      return NextResponse.json({ error: 'Unable to resolve authenticated customer identity' }, { status: 400 });
    }

    const rateLimit = checkRateLimit('orders-post', String(customerId), 10, 60 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many orders created. Please try again later.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimit.retryAfter),
          },
        }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const { items } = body as { items?: unknown };

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Items array is required and cannot be empty' }, { status: 400 });
    }

    if (items.length > MAX_ITEMS_COUNT) {
      return NextResponse.json(
        { error: `Order exceeds maximum allowed item lines (${MAX_ITEMS_COUNT})` },
        { status: 400 }
      );
    }

    // Consolidate and validate requested items
    const consolidatedQuantities = new Map<string, number>();

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        return NextResponse.json({ error: `Invalid item structure at index ${i}` }, { status: 400 });
      }

      const { product_id, quantity } = item as { product_id?: unknown; quantity?: unknown };

      if (!product_id || typeof product_id !== 'string') {
        return NextResponse.json({ error: `Valid product_id string required at index ${i}` }, { status: 400 });
      }

      const cleanProductId = product_id.trim();
      if (!mongoose.Types.ObjectId.isValid(cleanProductId)) {
        return NextResponse.json({ error: `Invalid product ID format: ${cleanProductId}` }, { status: 400 });
      }

      if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity <= 0) {
        return NextResponse.json(
          { error: `Quantity must be a positive integer for product: ${cleanProductId}` },
          { status: 400 }
        );
      }

      const currentQty = consolidatedQuantities.get(cleanProductId) || 0;
      const totalQty = currentQty + quantity;

      if (totalQty > MAX_ITEM_QUANTITY) {
        return NextResponse.json(
          { error: `Total quantity for product ${cleanProductId} cannot exceed ${MAX_ITEM_QUANTITY}` },
          { status: 400 }
        );
      }

      consolidatedQuantities.set(cleanProductId, totalQty);
    }

    await connectToDatabase();

    const uniqueProductIds: string[] = [];
    consolidatedQuantities.forEach((_, key) => {
      uniqueProductIds.push(key);
    });

    const dbProducts = await Product.find({ _id: { $in: uniqueProductIds } });

    const productMap = new Map<string, IProduct>();
    for (let i = 0; i < dbProducts.length; i++) {
      const prod = dbProducts[i];
      productMap.set(prod._id.toString(), prod);
    }

    // Verify all requested products exist in database
    for (let i = 0; i < uniqueProductIds.length; i++) {
      const productId = uniqueProductIds[i];
      if (!productMap.has(productId)) {
        return NextResponse.json({ error: `Product not found: ${productId}` }, { status: 404 });
      }
    }

    // Calculate authoritative totals using integer cents for financial precision
    let subtotalCents = 0;
    const authoritativeItems: Array<{ product_id: string; quantity: number; price_at_time: number }> = [];
    let configError: string | null = null;

    consolidatedQuantities.forEach((quantity, productId) => {
      if (configError) return;
      const product = productMap.get(productId);
      if (!product) {
        configError = `Product ${productId} could not be resolved`;
        return;
      }

      const unitPrice = Number(product.price);

      if (isNaN(unitPrice) || unitPrice < 0) {
        configError = `Authoritative price for product ${productId} is invalid`;
        return;
      }

      const unitPriceCents = Math.round(unitPrice * 100);
      subtotalCents += unitPriceCents * quantity;

      authoritativeItems.push({
        product_id: productId,
        quantity,
        price_at_time: Number((unitPriceCents / 100).toFixed(2)),
      });
    });

    if (configError) {
      return NextResponse.json({ error: configError }, { status: 500 });
    }

    const subtotal = subtotalCents / 100;

    // Existing checkout business rules:
    // Free shipping if subtotal > 200, otherwise $12.99
    const shippingCost = subtotal > 200 ? 0 : 12.99;
    const shippingCents = Math.round(shippingCost * 100);

    // Standard 5% tax
    const taxCents = Math.round(subtotalCents * 0.05);

    const calculatedTotal = Number(((subtotalCents + shippingCents + taxCents) / 100).toFixed(2));

    const newOrder = await Order.create({
      customer_id: String(customerId),
      items: authoritativeItems,
      total_amount: calculatedTotal,
      status: 'pending',
    });

    return NextResponse.json({ message: 'Order created', order: newOrder }, { status: 201 });
  } catch (error: unknown) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userObj = session.user as AuthUser;
    const customerId = userObj.id || userObj.email;
    if (!customerId) {
      return NextResponse.json({ error: 'Unable to resolve authenticated customer identity' }, { status: 400 });
    }

    const rateLimit = checkRateLimit('orders-get', String(customerId), 60, 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimit.retryAfter),
          },
        }
      );
    }

    await connectToDatabase();

    const userRole = userObj.role;
    const userId = userObj.id;
    const userEmail = userObj.email;

    const isAdminOrEditor = userRole === 'admin' || userRole === 'editor';

    // Role-based customer isolation:
    // Admins and editors can access all orders; standard customers can only access their own.
    const filter: Record<string, unknown> = isAdminOrEditor
      ? {}
      : {
          $or: [
            ...(userId ? [{ customer_id: String(userId) }] : []),
            ...(userEmail ? [{ customer_id: String(userEmail) }] : []),
          ],
        };

    const orders = await Order.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({ orders }, { status: 200 });
  } catch (error: unknown) {
    console.error('Order fetch error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
