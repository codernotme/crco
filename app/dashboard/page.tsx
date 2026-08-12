import type { Metadata } from "next";
import { AuthGate } from "@/components/shared/AuthGate";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { TransactionHistory } from "@/components/dashboard/TransactionHistory";
import { BalanceWidget } from "@/components/dashboard/BalanceWidget";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import Link from "next/link";
import { ArrowsRightLeftIcon } from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your personal Causeway Bridge dashboard — view balances, transaction history, and bridge analytics.",
};

export default function DashboardPage() {
  return (
    <AuthGate message="Connect your wallet to view your personal bridge dashboard.">
      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Dashboard
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Your cross-chain bridge activity and balances
            </p>
          </div>
          <Link
            href="/bridge"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors shadow-md shadow-orange-500/20 w-fit"
          >
            <ArrowsRightLeftIcon className="h-4 w-4" />
            Launch Bridge
          </Link>
        </div>

        {/* Stats row */}
        <StatsCards />

        {/* Main grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Transaction history — takes 2/3 */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base">Transaction History</h2>
              <Link
                href="/dashboard/history"
                className="text-xs text-orange-500 hover:text-orange-600 font-semibold"
              >
                View all →
              </Link>
            </div>
            <TransactionHistory limit={6} />
          </div>

          {/* Right column — 1/3 */}
          <div className="space-y-4">
            <BalanceWidget />
            <ActivityFeed />
          </div>
        </div>
      </div>
    </AuthGate>
  );
}
