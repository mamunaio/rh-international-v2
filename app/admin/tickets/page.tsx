"use client";

import { AdminSection, adminPanel } from "@/components/admin/AdminRecords";

export default function TicketsPage() {
  return <AdminSection title="Support Tickets"><p className={adminPanel + " p-5 text-sm text-muted-foreground"}>A ticket data source hasn’t been connected to this dashboard.</p></AdminSection>;
}
