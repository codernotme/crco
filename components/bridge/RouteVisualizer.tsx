"use client";

import { motion } from "framer-motion";
import { ChainIcon } from "@/components/shared/ChainIcon";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import { ArrowRightIcon, ArrowsRightLeftIcon } from "@heroicons/react/24/outline";

interface RouteVisualizerProps {
  sourceChainId: number;
  destChainId: number;
  amount?: string;
  tokenSymbol?: string;
}

export function RouteVisualizer({
  sourceChainId,
  destChainId,
  amount,
  tokenSymbol,
}: RouteVisualizerProps) {
  const source = SUPPORTED_CHAINS[sourceChainId];
  const dest = SUPPORTED_CHAINS[destChainId];

  return (
    <div className="relative flex items-center justify-between gap-4 rounded-xl border border-border/40 bg-muted/20 p-4">
      {/* Source */}
      <div className="flex flex-col items-center gap-1 min-w-[80px]">
        <ChainIcon chainId={sourceChainId} size={36} />
        <span className="text-xs font-medium">{source?.shortName}</span>
        <span className="text-[10px] text-muted-foreground">Source</span>
      </div>

      {/* Animated Arrow */}
      <div className="flex-1 flex flex-col items-center gap-1">
        <div className="relative w-full flex items-center justify-center">
          <div className="h-px w-full bg-gradient-to-r from-border/0 via-primary/40 to-border/0" />
          <motion.div
            className="absolute"
            animate={{ x: ["-40%", "40%"] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
              repeatType: "reverse",
            }}
          >
            <ArrowRightIcon
              
              className="text-primary drop-shadow-[0_0_6px_var(--color-primary)]"
            />
          </motion.div>
        </div>
        {amount && tokenSymbol && (
          <span className="text-xs font-mono text-muted-foreground">
            {amount} {tokenSymbol}
          </span>
        )}
      </div>

      {/* Destination */}
      <div className="flex flex-col items-center gap-1 min-w-[80px]">
        <ChainIcon chainId={destChainId} size={36} />
        <span className="text-xs font-medium">{dest?.shortName}</span>
        <span className="text-[10px] text-muted-foreground">Destination</span>
      </div>
    </div>
  );
}
