"use client";

import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ClockIcon, BoltIcon, ArrowPathIcon } from "@heroicons/react/24/outline";

interface BridgeStatsProps {
  estimatedTime?: string;
  estimatedFee?: string;
  isLoading?: boolean;
}

export function BridgeStats({
  estimatedTime = "~3 minutes",
  estimatedFee,
  isLoading = false,
}: BridgeStatsProps) {
  const stats = [
    {
      icon: ClockIcon,
      label: "Estimated Time",
      value: estimatedTime,
    },
    {
      icon: BoltIcon,
      label: "Bridge Fee",
      value: estimatedFee ?? "~0.001 ETH",
    },
    {
      icon: ArrowPathIcon,
      label: "Oracle Confirmations",
      value: "12 blocks",
    },
  ];

  return (
    <div className="rounded-lg border border-border/40 bg-muted/10 divide-y divide-border/30">
      {stats.map(({ icon: Icon, label, value }, i) => (
        <div
          key={label}
          className="flex items-center justify-between px-3 py-2.5"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon className="h-4 w-4" />
            {label}
          </div>
          {isLoading ? (
            <Skeleton className="h-4 w-20" />
          ) : (
            <span className="text-sm font-medium font-mono">{value}</span>
          )}
        </div>
      ))}
    </div>
  );
}
