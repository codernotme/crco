"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useConvexAuth } from "@/hooks/useConvexAuth";
import {
  ArrowTopRightOnSquareIcon,
  CheckBadgeIcon,
  XCircleIcon,
  ClockIcon,
  ArrowsRightLeftIcon,
  FunnelIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import type { Id } from "@/convex/_generated/dataModel";

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; Icon: React.ElementType }> = {
  completed: { label: "Completed", color: "text-emerald-600", bg: "bg-emerald-500/10", Icon: CheckBadgeIcon },
  failed: { label: "Failed", color: "text-red-500", bg: "bg-red-500/10", Icon: XCircleIcon },
  pending: { label: "Pending", color: "text-amber-500", bg: "bg-amber-500/10", Icon: ClockIcon },
  locking: { label: "Locking", color: "text-blue-500", bg: "bg-blue-500/10", Icon: ClockIcon },
  "awaiting-oracle": { label: "Oracle", color: "text-purple-500", bg: "bg-purple-500/10", Icon: ClockIcon },
  minting: { label: "Minting", color: "text-indigo-500", bg: "bg-indigo-500/10", Icon: ClockIcon },
  approving: { label: "Approving", color: "text-cyan-500", bg: "bg-cyan-500/10", Icon: ClockIcon },
  locked: { label: "Locked", color: "text-orange-500", bg: "bg-orange-500/10", Icon: ClockIcon },
};

const ALL_STATUSES = Object.keys(STATUS_CONFIG) as Array<keyof typeof STATUS_CONFIG>;

export function AdminTransactionTable() {
  const { walletAddress } = useConvexAuth();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [editingId, setEditingId] = useState<Id<"bridgeTransactions"> | null>(null);
  const [editStatus, setEditStatus] = useState("");
  const [editNote, setEditNote] = useState("");

  const txs = useQuery(
    api.transactions.getAllTransactions,
    walletAddress ? { adminWallet: walletAddress, limit: 100 } : "skip",
  );

  const overrideStatus = useMutation(api.transactions.adminOverrideStatus);

  const filtered =
    statusFilter === "all" ? txs : txs?.filter((t) => t.status === statusFilter);

  const handleOverride = async () => {
    if (!walletAddress || !editingId || !editStatus) return;
    try {
      await overrideStatus({
        adminWallet: walletAddress,
        txId: editingId,
        status: editStatus as Parameters<typeof overrideStatus>[0]["status"],
        adminNote: editNote || undefined,
      });
      toast.success("Transaction status updated");
      setEditingId(null);
      setEditStatus("");
      setEditNote("");
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const isLoading = txs === undefined;

  return (
    <div className="space-y-4">
      {/* Status filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <FunnelIcon className="h-4 w-4 text-muted-foreground shrink-0" />
        {["all", ...ALL_STATUSES].map((s) => (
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
            {s === "all" ? "All" : STATUS_CONFIG[s]?.label ?? s}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-border/60 bg-card overflow-hidden shadow-sm">
        {/* Header */}
        <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-4 py-3 border-b border-border/60 bg-muted/30">
          <p className="col-span-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Status</p>
          <p className="col-span-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Wallet</p>
          <p className="col-span-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Route</p>
          <p className="col-span-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Amount</p>
          <p className="col-span-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Time</p>
          <p className="col-span-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Edit</p>
        </div>

        {isLoading ? (
          <div className="space-y-px">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-14 bg-muted/30 animate-pulse" />
            ))}
          </div>
        ) : !filtered || filtered.length === 0 ? (
          <div className="py-12 text-center">
            <ArrowsRightLeftIcon className="h-10 w-10 text-muted-foreground/30 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No transactions found</p>
          </div>
        ) : (
          <div>
            {filtered.map((tx, i) => {
              const cfg = STATUS_CONFIG[tx.status] ?? STATUS_CONFIG["pending"];
              const srcChain = SUPPORTED_CHAINS[tx.sourceChainId];
              const dstChain = SUPPORTED_CHAINS[tx.destChainId];
              const explorer = srcChain?.blockExplorer;
              const txHash = tx.lockTxHash ?? tx.approveTxHash;
              const isEditing = editingId === tx._id;

              return (
                <div key={tx._id}>
                  <div
                    className={cn(
                      "flex flex-col sm:grid sm:grid-cols-12 gap-2 sm:gap-3 px-4 py-3 items-start sm:items-center border-b border-border/30 last:border-0",
                      i % 2 === 0 ? "bg-transparent" : "bg-muted/10",
                    )}
                  >
                    {/* Status */}
                    <div className="sm:col-span-2 flex items-center gap-1.5">
                      <cfg.Icon className={cn("h-4 w-4", cfg.color)} />
                      <span className={cn("text-[10px] font-bold uppercase", cfg.color)}>
                        {cfg.label}
                      </span>
                    </div>

                    {/* Wallet */}
                    <p className="sm:col-span-3 text-xs font-mono text-muted-foreground truncate">
                      {tx.walletAddress
                        ? `${tx.walletAddress.slice(0, 8)}…${tx.walletAddress.slice(-6)}`
                        : "—"}
                    </p>

                    {/* Route */}
                    <div className="sm:col-span-2 flex items-center gap-1 text-xs font-semibold">
                      <span>{srcChain?.shortName ?? tx.sourceChainId}</span>
                      <ArrowsRightLeftIcon className="h-3 w-3 text-muted-foreground shrink-0" />
                      <span>{dstChain?.shortName ?? tx.destChainId}</span>
                    </div>

                    {/* Amount */}
                    <p className="sm:col-span-2 text-xs font-mono font-bold">
                      {tx.amountFormatted} {tx.tokenSymbol}
                    </p>

                    {/* Time */}
                    <p className="sm:col-span-2 text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(tx.createdAt), { addSuffix: true })}
                    </p>

                    {/* Actions */}
                    <div className="sm:col-span-1 flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditingId(tx._id);
                          setEditStatus(tx.status);
                          setEditNote(tx.adminNote ?? "");
                        }}
                        className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                        title="Override status"
                      >
                        <PencilSquareIcon className="h-4 w-4" />
                      </button>
                      {txHash && explorer && (
                        <a
                          href={`${explorer}/tx/${txHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Edit Panel */}
                  {isEditing && (
                    <div className="px-4 py-3 bg-muted/20 border-b border-border/30 space-y-3">
                      <p className="text-xs font-bold">Override Transaction Status</p>
                      <div className="flex flex-wrap gap-2">
                        {ALL_STATUSES.map((s) => (
                          <button
                            key={s}
                            onClick={() => setEditStatus(s)}
                            className={cn(
                              "text-[10px] font-semibold px-2.5 py-1 rounded-full border transition-all",
                              editStatus === s
                                ? "bg-orange-500 text-white border-transparent"
                                : "bg-muted text-muted-foreground border-border hover:text-foreground",
                            )}
                          >
                            {STATUS_CONFIG[s]?.label ?? s}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        placeholder="Admin note (optional)"
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-border/60 bg-background focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleOverride}
                          className="text-xs font-semibold px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                        >
                          Save Override
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="text-xs font-semibold px-4 py-2 rounded-lg bg-muted text-muted-foreground hover:text-foreground transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{filtered?.length ?? 0} transactions shown</p>
    </div>
  );
}
