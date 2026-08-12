"use client";

import { useQuery } from "@tanstack/react-query";
import { useAccount } from "wagmi";
import type { BridgeTx } from "@/types/bridge";

// TODO: Replace with real on-chain event indexer / subgraph
async function fetchTxHistory(address: string): Promise<BridgeTx[]> {
  await new Promise((r) => setTimeout(r, 400));
  return []; // Returns empty; hook into real events / subgraph here
}

export function useTxHistory() {
  const { address } = useAccount();

  return useQuery({
    queryKey: ["tx-history", address],
    queryFn: () => fetchTxHistory(address!),
    enabled: !!address,
    staleTime: 15_000,
    refetchInterval: 30_000,
  });
}
