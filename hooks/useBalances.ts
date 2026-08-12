"use client";

import { useReadContract, useAccount } from "wagmi";
import { formatUnits } from "viem";
import { ERC20_ABI } from "@/lib/contracts";
import { getTokensForChain } from "@/lib/tokens";
import type { TokenBalance } from "@/types/token";
import type { SupportedChainId } from "@/types/chain";

export function useBalances(chainId: number) {
  const { address } = useAccount();
  const tokens = getTokensForChain(chainId);
  // Cast to wagmi-expected literal union; unsupported chains return empty
  const wagmiChainId = chainId as SupportedChainId;

  const results = tokens.map((token) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { data: balance, isLoading } = useReadContract({
      address: token.address,
      abi: ERC20_ABI,
      functionName: "balanceOf",
      args: address ? [address] : undefined,
      chainId: wagmiChainId,
      query: { enabled: !!address },
    });

    return {
      token,
      balance: balance ?? 0n,
      formatted: balance ? formatUnits(balance, token.decimals) : "0.0",
      isLoading,
    } satisfies TokenBalance & { isLoading: boolean };
  });

  return {
    balances: results,
    isLoading: results.some((r) => r.isLoading),
  };
}
