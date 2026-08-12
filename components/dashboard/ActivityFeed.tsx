"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useConvexAuth } from "@/hooks/useConvexAuth";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import {
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ArrowsRightLeftIcon,
} from "@heroicons/react/24/outline";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

const STATUS_ICONS: Record<string, { Icon: React.ElementType; color: string }> = {
  completed: { Icon: CheckCircleIcon, color: "text-emerald-500" },
  failed: { Icon: XCircleIcon, color: "text-red-500" },
  pending: { Icon: ClockIcon, color: "text-amber-400" },
  locking: { Icon: ClockIcon, color: "text-blue-400" },
  "awaiting-oracle": { Icon: ClockIcon, color: "text-purple-400" },
  minting: { Icon: ClockIcon, color: "text-indigo-400" },
  approving: { Icon: ClockIcon, color: "text-cyan-400" },
  locked: { Icon: ClockIcon, color: "text-orange-400" },
};

export function ActivityFeed() {
  const { walletAddress } = useConvexAuth();
  const txHistory = useQuery(
    api.transactions.getUserTransactions,
    walletAddress ? { walletAddress, limit: 8 } : "skip",
  );

  const isLoading = txHistory === undefined;

  return (
    <div className="rounded-2xl bg-card border border-border/60 p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <ArrowsRightLeftIcon className="h-5 w-5 text-orange-500" />
        <h3 className="font-bold text-sm">Recent Activity</h3>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-10 bg-muted animate-pulse rounded-xl" />
          ))}
        </div>
      ) : !txHistory || txHistory.length === 0 ? (
        <p className="text-xs text-muted-foreground py-6 text-center">
          No activity yet. Make your first bridge transfer!
        </p>
      ) : (
        <div className="space-y-3 relative">
          {/* Timeline line */}
          <div className="absolute left-[17px] top-3 bottom-3 w-0.5 bg-border/60" />

          {txHistory.map((tx) => {
            const cfg = STATUS_ICONS[tx.status] ?? STATUS_ICONS["pending"];
            const srcChain = SUPPORTED_CHAINS[tx.sourceChainId];
            const dstChain = SUPPORTED_CHAINS[tx.destChainId];

            return (
              <div key={tx._id} className="flex items-start gap-3 relative pl-1">
                <div className="h-8 w-8 rounded-full bg-card border border-border/60 flex items-center justify-center shrink-0 z-10">
                  <cfg.Icon className={cn("h-4 w-4", cfg.color)} />
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-xs font-semibold">
                    {tx.amountFormatted} {tx.tokenSymbol} ·{" "}
                    {srcChain?.shortName ?? tx.sourceChainId} →{" "}
                    {dstChain?.shortName ?? tx.destChainId}
                  </p>
                  <p className="text-[10px] text-muted-foreground capitalize">
                    {tx.status} ·{" "}
                    {formatDistanceToNow(new Date(tx.createdAt), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
