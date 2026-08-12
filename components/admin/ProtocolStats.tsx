"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useConvexAuth } from "@/hooks/useConvexAuth";
import {
  ArrowsRightLeftIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  UsersIcon,
  CubeIcon,
  SignalIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
import { formatUnits } from "viem";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useState } from "react";

function StatCard({
  label,
  value,
  icon: Icon,
  color,
  bg,
  sub,
  loading,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  sub?: string;
  loading?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-card border border-border/60 p-5 flex items-start gap-4 shadow-sm">
      <div className={cn("h-11 w-11 rounded-xl flex items-center justify-center shrink-0", bg)}>
        <Icon className={cn("h-5 w-5", color)} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
        {loading ? (
          <div className="h-7 w-28 bg-muted animate-pulse rounded mt-1" />
        ) : (
          <p className="text-2xl font-extrabold text-foreground font-mono mt-0.5">{value}</p>
        )}
        {sub && <p className="text-[11px] text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export function ProtocolStats() {
  const { walletAddress } = useConvexAuth();
  const stats = useQuery(api.stats.getProtocolStats);
  const dailyVolume = useQuery(api.stats.getDailyVolume, { days: 7 });
  const updateStatus = useMutation(api.stats.updateProtocolStatus);

  const [updatingStatus, setUpdatingStatus] = useState(false);

  const loading = stats === undefined;

  const totalVol =
    stats?.totalVolumeBridged && stats.totalVolumeBridged !== "0"
      ? Number(formatUnits(BigInt(stats.totalVolumeBridged), 18)).toLocaleString(undefined, {
          maximumFractionDigits: 2,
        })
      : "0.00";

  const handleStatusChange = async (newStatus: "operational" | "degraded" | "maintenance") => {
    if (!walletAddress) return;
    setUpdatingStatus(true);
    try {
      await updateStatus({ adminWallet: walletAddress, protocolStatus: newStatus });
      toast.success(`Protocol status set to ${newStatus}`);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const statusConfig = {
    operational: { label: "Operational", color: "text-emerald-500", dot: "bg-emerald-500" },
    degraded: { label: "Degraded", color: "text-amber-500", dot: "bg-amber-500" },
    maintenance: { label: "Maintenance", color: "text-red-500", dot: "bg-red-500" },
  };

  const currentStatus =
    stats?.protocolStatus && stats.protocolStatus in statusConfig
      ? statusConfig[stats.protocolStatus as keyof typeof statusConfig]
      : statusConfig.operational;

  return (
    <div className="space-y-6">
      {/* Protocol Status Banner */}
      <div className="rounded-2xl bg-card border border-border/60 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className={cn("h-3 w-3 rounded-full animate-pulse", currentStatus.dot)} />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Protocol Status</p>
            <p className={cn("text-lg font-extrabold", currentStatus.color)}>{currentStatus.label}</p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          {(["operational", "degraded", "maintenance"] as const).map((s) => (
            <button
              key={s}
              disabled={updatingStatus || stats?.protocolStatus === s}
              onClick={() => handleStatusChange(s)}
              className={cn(
                "text-xs font-semibold px-3 py-1.5 rounded-full border transition-all disabled:opacity-40",
                stats?.protocolStatus === s
                  ? "bg-foreground text-background border-transparent"
                  : "bg-muted text-muted-foreground border-border hover:text-foreground",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Transactions"
          value={String(stats?.totalTransactions ?? 0)}
          icon={ArrowsRightLeftIcon}
          color="text-orange-500"
          bg="bg-orange-500/10"
          loading={loading}
        />
        <StatCard
          label="Total Volume"
          value={`${totalVol} CSWY`}
          icon={CubeIcon}
          color="text-indigo-500"
          bg="bg-indigo-500/10"
          loading={loading}
        />
        <StatCard
          label="Unique Users"
          value={String(stats?.totalUniqueUsers ?? 0)}
          icon={UsersIcon}
          color="text-blue-500"
          bg="bg-blue-500/10"
          loading={loading}
        />
        <StatCard
          label="Uptime"
          value={`${stats?.uptimePercent ?? 99.9}%`}
          icon={SignalIcon}
          color="text-emerald-500"
          bg="bg-emerald-500/10"
          sub="Last 30 days"
          loading={loading}
        />
      </div>

      {/* Secondary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          label="Completed"
          value={String(stats?.completedTransactions ?? 0)}
          icon={CheckCircleIcon}
          color="text-emerald-600"
          bg="bg-emerald-500/10"
          loading={loading}
        />
        <StatCard
          label="Pending"
          value={String(stats?.pendingTransactions ?? 0)}
          icon={ClockIcon}
          color="text-amber-500"
          bg="bg-amber-500/10"
          loading={loading}
        />
        <StatCard
          label="Failed"
          value={String(stats?.failedTransactions ?? 0)}
          icon={XCircleIcon}
          color="text-red-500"
          bg="bg-red-500/10"
          loading={loading}
        />
      </div>

      {/* Route breakdown */}
      <div className="rounded-2xl bg-card border border-border/60 p-5 shadow-sm">
        <h3 className="font-bold text-sm mb-4">Route Breakdown</h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            {
              label: "Amoy → Sepolia",
              count: stats?.amoyToSepoliaCount ?? 0,
              total: stats?.totalTransactions ?? 1,
              color: "bg-purple-500",
            },
            {
              label: "Sepolia → Amoy",
              count: stats?.sepoliaToAmoyCount ?? 0,
              total: stats?.totalTransactions ?? 1,
              color: "bg-blue-500",
            },
          ].map(({ label, count, total, color }) => {
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            return (
              <div key={label} className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span>{label}</span>
                  <span className="text-muted-foreground">{pct}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full transition-all", color)}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-[11px] text-muted-foreground">{count} transactions</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 7-day volume chart (bar chart) */}
      {dailyVolume && dailyVolume.length > 0 && (
        <div className="rounded-2xl bg-card border border-border/60 p-5 shadow-sm">
          <h3 className="font-bold text-sm mb-4">7-Day Transaction Volume</h3>
          <div className="flex items-end gap-2 h-32">
            {dailyVolume.map((d) => {
              const maxTx = Math.max(...dailyVolume.map((x) => x.txCount), 1);
              const pct = (d.txCount / maxTx) * 100;
              return (
                <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex items-end justify-center" style={{ height: "96px" }}>
                    <div
                      className="w-full rounded-t-lg bg-orange-500/80 hover:bg-orange-500 transition-all cursor-default min-h-[4px]"
                      style={{ height: `${Math.max(pct, 2)}%` }}
                      title={`${d.txCount} txns`}
                    />
                  </div>
                  <p className="text-[9px] text-muted-foreground font-mono">
                    {d.date.slice(5)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
