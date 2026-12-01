"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import cardStyles from "@/components/HomepageCards.module.css";
import { Mail, Lock, User, Eye, EyeOff, ArrowRight } from "lucide-react";
import { signIn } from "next-auth/react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

const Auth = () => {
  const navigate = useRouter();
  const { toast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", fullName: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const res = await signIn("credentials", {
          redirect: false,
          email: form.email,
          password: form.password,
        });
        
        if (res?.error) {
          throw new Error(res.error);
        }
        
        toast({ title: "Welcome back!" });
        const requested = new URLSearchParams(window.location.search).get("callbackUrl");
        const destination = requested?.startsWith("/") ? new URL(requested, window.location.origin) : null;
        navigate.push(destination?.origin === window.location.origin ? destination.pathname + destination.search + destination.hash : "/");
      } else {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
            name: form.fullName,
          }),
        });
        
        const data = await res.json();
        
        if (!res.ok) {
          throw new Error(data.error || "Registration failed");
        }
        
        toast({ title: "Account created!", description: "You can now sign in." });
        setIsLogin(true);
      }
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full pl-11 pr-4 py-3.5 text-sm rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/40 focus:shadow-[0_0_12px_hsl(var(--primary)/0.1)] transition-all";

  return (
    <div className={cardStyles.cards + " relative flex min-h-dvh flex-col justify-center bg-background pb-12 pt-24"}>

      
      {/* Back to Home Button */}
      <div className="absolute top-6 left-6 z-20">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-secondary/30 border border-border/30 text-muted-foreground hover:text-foreground transition-all hover:bg-secondary/50 backdrop-blur-sm"
        >
          <ArrowRight className="w-3.5 h-3.5 rotate-180 group-hover:-translate-x-0.5 transition-transform" />
          Back to Home
        </Link>
      </div>

      <section className="relative z-10 px-6">
        <div className="max-w-md mx-auto">
          <main className="rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235] p-6 sm:p-8">
            <div className="text-center mb-8">
              <h1
                className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {isLogin ? <>Welcome <span className="text-gradient-cyan">back</span></> : <>Create <span className="text-gradient-cyan">an account</span></>}
              </h1>
              <p className="text-sm text-muted-foreground">
                {isLogin ? "Sign in to your account" : "Get started with RH International"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                  <input
                    className={inputClass}
                    aria-label="Full Name" autoComplete="name" placeholder="Full Name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    required
                  />
                </div>
              )}
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                <input
                  className={inputClass}
                  type="email"
                  aria-label="Email" autoComplete="email" placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                <input
                  className={inputClass}
                  type={showPassword ? "text" : "password"}
                  aria-label="Password" autoComplete={isLogin ? "current-password" : "new-password"} placeholder="Password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <button
                type="submit" data-home-button=""
                disabled={loading}
                className="w-full py-3.5 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_hsl(var(--primary)/0.3)] text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary font-semibold hover:underline"
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </main>
        </div>
      </section>
    </div>
  );
};

export default Auth;
