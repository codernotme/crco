"use client";

import { useQuery } from "convex/react";
import { useAccount } from "wagmi";
import { api } from "@/convex/_generated/api";

/**
 * Real Convex-backed transaction history hook.
 * Replaces the previous stub that returned an empty array.
 */
export function useTxHistory() {
  const { address } = useAccount();

  const data = useQuery(
    api.transactions.getUserTransactions,
    address ? { walletAddress: address.toLowerCase(), limit: 50 } : "skip",
  );

  return {
    data: data ?? [],
    isLoading: data === undefined,
    isError: false,
  };
}
