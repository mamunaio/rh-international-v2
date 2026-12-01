"use client";

import { AdminSection, adminPanel } from "@/components/admin/AdminRecords";

export default function LeadsPage() {
  return <AdminSection title="CRM Leads"><p className={adminPanel + " p-5 text-sm text-muted-foreground"}>A CRM data source hasn’t been connected to this dashboard.</p></AdminSection>;
}
