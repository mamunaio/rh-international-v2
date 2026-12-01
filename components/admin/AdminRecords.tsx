"use client";

import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";

type Product = { _id: string; title: string; category?: string; price: number };
type Order = { _id: string; status: string; total_amount: number; createdAt: string };
type Records = { products: Product; orders: Order };
const currency = new Intl.NumberFormat("en", { style: "currency", currency: "USD" });

export const adminPanel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const heading = "text-2xl font-bold tracking-tight [font-family:'Space_Grotesk',sans-serif]";

export function useAdminRecords<Key extends keyof Records>(resource: Key) {
  return useQuery({
    queryKey: ["admin", resource],
    queryFn: async ({ signal }): Promise<Records[Key][]> => {
      const response = await fetch("/api/" + resource, { signal });
      if (!response.ok) throw new Error("Could not load " + resource);
      const data = await response.json();
      if (!Array.isArray(data[resource])) throw new Error("Invalid " + resource + " response");
      return data[resource];
    },
  });
}

export function AdminSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-labelledby="admin-section-heading">
      <h2 id="admin-section-heading" className={heading + " mb-5"}><span className="text-gradient-cyan">{title}</span></h2>
      {children}
    </section>
  );
}

function AdminTable<Row extends { _id: string }>({ title, records, columns }: {
  title: string;
  records: { data?: Row[]; isPending: boolean; isError: boolean; refetch: () => unknown };
  columns: { label: string; cell: (row: Row) => ReactNode }[];
}) {
  return (
    <AdminSection title={title}>
      <div className={adminPanel + " overflow-hidden"}>
        {records.isPending ? <p role="status" className="p-5 text-sm text-muted-foreground">Loading {title.toLowerCase()}…</p>
          : records.isError ? (
            <div className="flex flex-wrap items-center gap-3 p-5">
              <p role="alert" className="text-sm text-destructive">Could not load {title.toLowerCase()}.</p>
              <button type="button" onClick={() => records.refetch()} className="rounded-md border border-border px-3 py-2 text-sm font-semibold hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Retry</button>
            </div>
          ) : records.data?.length ? (
            <div className="overflow-x-auto">
              <table aria-label={title} className="w-full text-left text-sm">
                <thead className="bg-muted/60"><tr>{columns.map(({ label }) => <th key={label} scope="col" className="px-4 py-3 font-semibold">{label}</th>)}</tr></thead>
                <tbody>{records.data.map((row) => <tr key={row._id} className="border-t border-border hover:bg-muted/40">{columns.map(({ label, cell }) => <td key={label} className="px-4 py-3">{cell(row)}</td>)}</tr>)}</tbody>
              </table>
            </div>
          ) : <p className="p-5 text-sm text-muted-foreground">No {title.toLowerCase()} found.</p>}
      </div>
    </AdminSection>
  );
}

export function AdminProducts() {
  const records = useAdminRecords("products");
  return <AdminTable title="Products" records={records} columns={[
    { label: "Product", cell: (product) => product.title },
    { label: "Category", cell: (product) => product.category || "—" },
    { label: "Price", cell: (product) => currency.format(product.price) },
  ]} />;
}

export function AdminOrders() {
  const records = useAdminRecords("orders");
  return <AdminTable title="Orders" records={records} columns={[
    { label: "Order", cell: (order) => <span className="font-mono">{order._id}</span> },
    { label: "Status", cell: (order) => <span className="capitalize">{order.status}</span> },
    { label: "Total", cell: (order) => currency.format(order.total_amount) },
    { label: "Created", cell: (order) => order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-CA") : "—" },
  ]} />;
}
