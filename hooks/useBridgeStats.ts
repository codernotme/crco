"use client";

import { useQuery } from "@tanstack/react-query";
import type { BridgeStats } from "@/types/bridge";

// In a real deployment this would be fetched from a backend / subgraph.
// For now we return a static mock that can be replaced with real API calls.
async function fetchBridgeStats(): Promise<BridgeStats> {
  // TODO: Replace with real subgraph / API endpoint
  await new Promise((r) => setTimeout(r, 600)); // simulate network
  return {
    tvlUsd: "$1,240,000",
    volume24hUsd: "$84,500",
    totalTransactions: 4287,
    activeTransfers: 12,
    supportedChains: 2,
    supportedTokens: 1,
  };
}

export function useBridgeStats() {
  return useQuery({
    queryKey: ["bridge-stats"],
    queryFn: fetchBridgeStats,
    staleTime: 30_000,
    refetchInterval: 60_000,
  });
}
