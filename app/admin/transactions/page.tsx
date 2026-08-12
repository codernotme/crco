import type { Metadata } from "next";
import { AdminTransactionTable } from "@/components/admin/TransactionTable";

export const metadata: Metadata = { title: "Admin — Transactions" };

export default function AdminTransactionsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">All Transactions</h1>
        <p className="text-sm text-muted-foreground mt-1">
          View and manage all protocol bridge transactions
        </p>
      </div>
      <AdminTransactionTable />
    </div>
  );
}
