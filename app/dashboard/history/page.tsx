import type { Metadata } from "next";
import { AuthGate } from "@/components/shared/AuthGate";
import { TransactionHistory } from "@/components/dashboard/TransactionHistory";

export const metadata: Metadata = { title: "Transaction History" };

export default function HistoryPage() {
  return (
    <AuthGate>
      <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Transaction History</h1>
          <p className="text-sm text-muted-foreground mt-1">
            All your bridge transactions across Polygon Amoy and Ethereum Sepolia
          </p>
        </div>
        <TransactionHistory limit={100} />
      </div>
    </AuthGate>
  );
}
