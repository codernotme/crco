"use client";

import { useEffect } from "react";
import { useAccount } from "wagmi";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

/**
 * Syncs the connected wagmi wallet address with the Convex users table.
 * Call this hook once near the top of the app (e.g. in a layout component).
 */
export function useConvexAuth() {
  const { address, isConnected } = useAccount();
  const upsertUser = useMutation(api.users.upsertUser);

  const convexUser = useQuery(
    api.users.getUserByWallet,
    address ? { walletAddress: address.toLowerCase() } : "skip",
  );

  useEffect(() => {
    if (isConnected && address) {
      upsertUser({ walletAddress: address.toLowerCase() }).catch(console.error);
    }
  }, [address, isConnected, upsertUser]);

  return {
    convexUser,
    walletAddress: address?.toLowerCase(),
    isAdmin: convexUser?.role === "admin",
    isConnected,
  };
}
