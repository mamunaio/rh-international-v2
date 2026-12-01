"use client";

import Link from "next/link";
import { AdminSection, adminPanel, useAdminRecords } from "@/components/admin/AdminRecords";

export default function AdminOverview() {
  const products = useAdminRecords("products");
  const orders = useAdminRecords("orders");
  const total = orders.data?.filter(({ status }) => status === "completed").reduce((sum, order) => sum + order.total_amount, 0);
  const currency = new Intl.NumberFormat("en", { style: "currency", currency: "USD" });
  const summary = [
    { label: "Products", value: products.data?.length, href: "/admin/products" },
    { label: "Orders", value: orders.data?.length, href: "/admin/orders" },
    { label: "Completed order value", value: total === undefined ? undefined : currency.format(total), href: "/admin/orders" },
  ];

  return (
    <AdminSection title="Dashboard Overview">
      {(products.isError || orders.isError) && <p role="alert" className="mb-4 text-sm text-destructive">Some dashboard data couldn’t be loaded.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {summary.map(({ label, value, href }) => (
          <Link key={label} href={href} data-home-card="" className={adminPanel + " block p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"}>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="mt-2 text-2xl font-bold">{value ?? "—"}</p>
          </Link>
        ))}
      </div>
    </AdminSection>
  );
}
