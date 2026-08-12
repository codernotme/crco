import type { Metadata } from "next";
import { AuthGate } from "@/components/shared/AuthGate";
import { BalanceWidget } from "@/components/dashboard/BalanceWidget";

export const metadata: Metadata = { title: "Token Balances" };

export default function BalancesPage() {
  return (
    <AuthGate>
      <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Token Balances</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your CSWY and native token balances across all supported chains
          </p>
        </div>
        <BalanceWidget />
      </div>
    </AuthGate>
  );
}
