"use client";

import { motion } from "framer-motion";
import { useBridgeStats } from "@/hooks/useBridgeStats";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowTrendingUpIcon, ArrowsRightLeftIcon, LinkIcon, Square3Stack3DIcon } from "@heroicons/react/24/outline";

const ICONS = [ArrowTrendingUpIcon, ArrowsRightLeftIcon, LinkIcon, Square3Stack3DIcon];

export function StatsBar() {
  const { data: stats, isLoading } = useBridgeStats();

  const items = [
    { label: "Total Value Locked", value: stats?.tvlUsd },
    { label: "24h Volume", value: stats?.volume24hUsd },
    { label: "Total Transactions", value: stats?.totalTransactions?.toLocaleString() },
    { label: "Supported Chains", value: stats?.supportedChains?.toString() },
  ];

  return (
    <section className="border-y border-border/40 bg-card/30 backdrop-blur-sm py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map(({ label, value }, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-1 text-center"
              >
                <Icon className="w-5 h-5 text-primary/70 mb-1" />
                {isLoading ? (
                  <Skeleton className="h-7 w-24" />
                ) : (
                  <span className="text-2xl font-bold font-mono">{value ?? "—"}</span>
                )}
                <span className="text-xs text-muted-foreground">{label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
