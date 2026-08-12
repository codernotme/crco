"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useConvexAuth } from "@/hooks/useConvexAuth";
import {
  ArrowsRightLeftIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  CubeIcon,
} from "@heroicons/react/24/outline";
import { formatUnits } from "viem";

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: React.ElementType;
  colorClass: string;
  bgClass: string;
  loading?: boolean;
}

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  colorClass,
  bgClass,
  loading,
}: StatCardProps) {
  return (
    <div className="rounded-2xl bg-card border border-border/60 p-5 flex items-start gap-4 shadow-sm">
      <div
        className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${bgClass}`}
      >
        <Icon className={`h-5 w-5 ${colorClass}`} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        {loading ? (
          <div className="h-7 w-24 bg-muted animate-pulse rounded mt-1" />
        ) : (
          <p className="text-2xl font-extrabold text-foreground font-mono mt-0.5">
            {value}
          </p>
        )}
        {sub && (
          <p className="text-[11px] text-muted-foreground mt-0.5">{sub}</p>
        )}
      </div>
    </div>
  );
}

export function StatsCards() {
  const { walletAddress } = useConvexAuth();

  const txHistory = useQuery(
    api.transactions.getUserTransactions,
    walletAddress ? { walletAddress, limit: 200 } : "skip",
  );

  const loading = txHistory === undefined;

  const total = txHistory?.length ?? 0;
  const completed =
    txHistory?.filter((t) => t.status === "completed").length ?? 0;
  const failed = txHistory?.filter((t) => t.status === "failed").length ?? 0;
  const pending =
    txHistory?.filter(
      (t) => !["completed", "failed"].includes(t.status),
    ).length ?? 0;

  const totalWei =
    txHistory
      ?.filter((t) => t.status === "completed")
      .reduce((acc, t) => {
        try {
          return acc + BigInt(t.amount);
        } catch {
          return acc;
        }
      }, BigInt(0)) ?? BigInt(0);

  const totalFormatted =
    totalWei > BigInt(0)
      ? Number(formatUnits(totalWei, 18)).toLocaleString(undefined, {
          maximumFractionDigits: 2,
        })
      : "0.00";

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Bridged"
        value={`${totalFormatted} CSWY`}
        sub="Completed transfers"
        icon={CubeIcon}
        colorClass="text-orange-600"
        bgClass="bg-orange-500/10"
        loading={loading}
      />
      <StatCard
        label="Transactions"
        value={String(total)}
        sub="All time"
        icon={ArrowsRightLeftIcon}
        colorClass="text-indigo-600"
        bgClass="bg-indigo-500/10"
        loading={loading}
      />
      <StatCard
        label="Completed"
        value={String(completed)}
        sub={total > 0 ? `${Math.round((completed / total) * 100)}% success` : "—"}
        icon={CheckCircleIcon}
        colorClass="text-emerald-600"
        bgClass="bg-emerald-500/10"
        loading={loading}
      />
      <StatCard
        label="Pending / Failed"
        value={`${pending} / ${failed}`}
        sub="Active + errors"
        icon={failed > 0 ? XCircleIcon : ClockIcon}
        colorClass={failed > 0 ? "text-red-500" : "text-amber-500"}
        bgClass={failed > 0 ? "bg-red-500/10" : "bg-amber-500/10"}
        loading={loading}
      />
    </div>
  );
}
