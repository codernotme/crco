"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useConvexAuth } from "@/hooks/useConvexAuth";
import {
  ArrowTopRightOnSquareIcon,
  CheckBadgeIcon,
  XCircleIcon,
  ClockIcon,
  ArrowsRightLeftIcon,
  FunnelIcon,
} from "@heroicons/react/24/outline";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";

const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; bg: string; Icon: React.ElementType }
> = {
  completed: {
    label: "Completed",
    color: "text-emerald-600",
    bg: "bg-emerald-500/10",
    Icon: CheckBadgeIcon,
  },
  failed: {
    label: "Failed",
    color: "text-red-500",
    bg: "bg-red-500/10",
    Icon: XCircleIcon,
  },
  pending: {
    label: "Pending",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    Icon: ClockIcon,
  },
  locking: {
    label: "Locking",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    Icon: ClockIcon,
  },
  "awaiting-oracle": {
    label: "Oracle",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    Icon: ClockIcon,
  },
  minting: {
    label: "Minting",
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
    Icon: ClockIcon,
  },
  approving: {
    label: "Approving",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    Icon: ClockIcon,
  },
  locked: {
    label: "Locked",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    Icon: ClockIcon,
  },
};

function TxRow({ tx }: { tx: ReturnType<typeof Object.values>[0] & Record<string, unknown> }) {
  const config = STATUS_CONFIG[tx.status as string] ?? STATUS_CONFIG["pending"];
  const { Icon, label, color, bg } = config;

  const srcChain = SUPPORTED_CHAINS[tx.sourceChainId as number];
  const dstChain = SUPPORTED_CHAINS[tx.destChainId as number];
  const explorer = srcChain?.blockExplorer;
  const txHash = (tx.lockTxHash as string) ?? (tx.approveTxHash as string);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-2xl border border-border/50 bg-card hover:border-orange-500/30 transition-all">
      {/* Status badge */}
      <div
        className={cn(
          "h-9 w-9 rounded-xl flex items-center justify-center shrink-0",
          bg,
        )}
      >
        <Icon className={cn("h-4 w-4", color)} />
      </div>

      {/* Route */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 text-sm font-semibold">
          <span className="truncate">{srcChain?.shortName ?? `Chain ${tx.sourceChainId}`}</span>
          <ArrowsRightLeftIcon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <span className="truncate">{dstChain?.shortName ?? `Chain ${tx.destChainId}`}</span>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          {formatDistanceToNow(new Date(tx.createdAt as number), { addSuffix: true })}
        </p>
      </div>

      {/* Amount */}
      <div className="text-right sm:text-center">
        <p className="text-sm font-bold font-mono">{tx.amountFormatted as string} {tx.tokenSymbol as string}</p>
        <span
          className={cn(
            "inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-full mt-0.5",
            bg,
            color,
          )}
        >
          {label}
        </span>
      </div>

      {/* Explorer link */}
      {txHash && explorer && (
        <a
          href={`${explorer}/tx/${txHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground hover:text-foreground shrink-0"
          title="View on explorer"
        >
          <ArrowTopRightOnSquareIcon className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

export function TransactionHistory({ limit = 20 }: { limit?: number }) {
  const { walletAddress } = useConvexAuth();
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const txHistory = useQuery(
    api.transactions.getUserTransactions,
    walletAddress ? { walletAddress, limit } : "skip",
  );

  const filtered =
    statusFilter === "all"
      ? txHistory
      : txHistory?.filter((t) => t.status === statusFilter);

  const isLoading = txHistory === undefined;

  return (
    <div className="space-y-4">
      {/* Filter bar */}
      <div className="flex items-center gap-2 flex-wrap">
        <FunnelIcon className="h-4 w-4 text-muted-foreground" />
        {["all", "completed", "pending", "failed"].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={cn(
              "text-xs font-semibold px-3 py-1.5 rounded-full transition-all",
              statusFilter === s
                ? "bg-orange-500 text-white"
                : "bg-muted text-muted-foreground hover:text-foreground",
            )}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* List */}
      {isLoading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-2xl bg-muted animate-pulse"
            />
          ))}
        </div>
      ) : !filtered || filtered.length === 0 ? (
        <div className="py-16 text-center space-y-3">
          <ArrowsRightLeftIcon className="h-12 w-12 text-muted-foreground/30 mx-auto" />
          <p className="text-sm text-muted-foreground font-semibold">
            {statusFilter === "all"
              ? "No transactions yet. Bridge your first tokens!"
              : `No ${statusFilter} transactions found.`}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((tx) => (
            <TxRow key={tx._id} tx={tx as unknown as Record<string, unknown>} />
          ))}
        </div>
      )}
    </div>
  );
}
