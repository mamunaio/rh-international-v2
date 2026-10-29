import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import connectToDatabase from "@/lib/db";
import User from "@/models/User";
import { checkRateLimit, peekRateLimit, resetRateLimitKey, getClientIp } from "@/lib/rate-limiter";
import { isValidEmail } from "@/lib/email-security";

// Static pre-computed valid bcrypt hash for constant-time dummy comparisons
// Prevents account enumeration timing attacks when non-existent emails are queried
const DUMMY_HASH = "$2b$10$ZcvZn/WaPx.a8QINo2kBd.NHGjpnzcBse1D.hMzGNyluptkNGg1CW";

interface UserWithRole {
  id?: string;
  role?: string;
}

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        const rawEmail = typeof credentials.email === 'string' ? credentials.email.trim() : '';
        const password = typeof credentials.password === 'string' ? credentials.password : '';

        if (!rawEmail || !password) {
          throw new Error("Missing email or password");
        }

        const email = rawEmail.toLowerCase();

        // Length and format validation BEFORE expensive DB and bcrypt operations
        // Consistent with established password policy (8 to 128 characters)
        if (!isValidEmail(email) || password.length < 8 || password.length > 128) {
          throw new Error("Invalid email or password");
        }

        // Resolve client IP using validated getClientIp()
        const clientIp = req
          ? getClientIp(req as { headers?: Headers | Record<string, string | string[] | undefined> })
          : '127.0.0.1';

        // 1. IP-level rate limiting:
        // In fallback mode ('127.0.0.1'), a higher volume limit (60 attempts per 15m)
        // is applied to prevent shared lockout of unrelated clients when proxy headers are absent.
        const isFallbackIp = clientIp === '127.0.0.1';
        const ipLimitMax = isFallbackIp ? 60 : 10;
        const ipLimit = checkRateLimit('login-ip', clientIp, ipLimitMax, 15 * 60 * 1000);
        if (!ipLimit.allowed) {
          throw new Error("Too many login attempts. Please try again later.");
        }

        await connectToDatabase();

        const user = await User.findOne({ email });

        // 2. Non-existent account protection:
        // NEVER allocate rate-limiter keys for non-existent email addresses.
        // Doing so would allow attackers to flood the store with arbitrary emails and cause DoS.
        // Constant-time dummy hash comparison is executed to prevent timing-based user enumeration.
        if (!user) {
          await bcrypt.compare(password, DUMMY_HASH);
          throw new Error("Invalid email or password");
        }

        // 3. Account-level throttling check (Peek without state mutation)
        // Evaluated strictly for real accounts. Checks if account has >= 5 active failed attempts in 15m.
        const normalizedAccount = user.email.toLowerCase().trim();
        const accountLimitStatus = peekRateLimit('login-account', normalizedAccount, 5, 15 * 60 * 1000);
        if (!accountLimitStatus.allowed) {
          throw new Error("Too many login attempts. Please try again later.");
        }

        // 4. Password verification
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
          // Increment failed attempt counter only for real accounts on bad password
          checkRateLimit('login-account', normalizedAccount, 5, 15 * 60 * 1000);
          throw new Error("Invalid email or password");
        }

        // 5. Successful authentication: Reset failed-attempt counter
        resetRateLimitKey('login-account', normalizedAccount);

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as UserWithRole).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as UserWithRole).id = typeof token.id === "string" ? token.id : undefined;
        (session.user as UserWithRole).role = typeof token.role === "string" ? token.role : undefined;
      }
      return session;
    },
  },
};
