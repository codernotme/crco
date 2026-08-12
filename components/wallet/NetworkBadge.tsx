"use client";

import { useAccount, useChainId, useSwitchChain } from "wagmi";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function NetworkBadge({ className }: { className?: string }) {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const chain = SUPPORTED_CHAINS[chainId];

  if (!isConnected) return null;

  return (
    <Badge
      variant={chain ? "secondary" : "destructive"}
      className={cn(
        "gap-1.5 font-medium cursor-pointer select-none",
        "hover:opacity-80 transition-opacity",
        className,
      )}
      title={chain ? `Connected to ${chain.name}` : "Unsupported network"}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: chain?.color || "#ef4444" }}
      />
      {chain?.shortName || "Wrong Network"}
    </Badge>
  );
}
