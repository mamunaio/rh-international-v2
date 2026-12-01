"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { useAdminGuard } from "@/hooks/use-admin-guard";
import cardStyles from "@/components/HomepageCards.module.css";
import { Loader2 } from "lucide-react";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin, checking } = useAdminGuard();

  if (checking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <SidebarProvider>
      <div className={cardStyles.cards + " flex min-h-screen w-full bg-background"}>
        <AdminSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 flex h-16 items-center border-b border-border bg-card px-4 sm:px-6">
            <SidebarTrigger className="mr-4" />
            <h1
              className="text-sm font-bold text-foreground tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Admin <span className="text-gradient-cyan">Dashboard</span>
            </h1>
          </header>
          <main className="mx-auto w-full max-w-[90rem] flex-1 overflow-auto px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;
