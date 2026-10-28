import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);

export const GET = async (req: Request, context: { params: Promise<{ nextauth: string[] }> }) => {
  const params = await context.params;
  return handler(req, { params });
};

export const POST = async (req: Request, context: { params: Promise<{ nextauth: string[] }> }) => {
  const params = await context.params;
  return handler(req, { params });
};
