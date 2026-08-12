"use client";

import { useWriteContract, useWaitForTransactionReceipt, useAccount } from "wagmi";
import { parseUnits } from "viem";
import { useState, useCallback } from "react";
import { UNLOCK_AND_BURN_ABI, ERC20_ABI } from "@/lib/contracts";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import { toast } from "sonner";
import type { TxStatus } from "@/types/bridge";
import type { SupportedChainId } from "@/types/chain";

interface UnlockAndBurnParams {
  tokenAddress: `0x${string}`;
  tokenDecimals: number;
  amount: string;
  sourceChainId: number;
  destChainId: number;
  recipient?: `0x${string}`;
}

export function useUnlockAndBurn() {
  const { address } = useAccount();
  const [status, setStatus] = useState<TxStatus>("idle");
  const [burnTxHash, setBurnTxHash] = useState<`0x${string}` | undefined>();

  const { writeContractAsync } = useWriteContract();

  const { isLoading: isWaiting } = useWaitForTransactionReceipt({
    hash: burnTxHash,
    query: { enabled: !!burnTxHash },
  });

  const unlockAndBurn = useCallback(
    async ({
      tokenAddress,
      tokenDecimals,
      amount,
      sourceChainId,
      destChainId,
      recipient,
    }: UnlockAndBurnParams) => {
      if (!address) {
        toast.error("Wallet not connected");
        return;
      }

      const bridgeAddress = SUPPORTED_CHAINS[sourceChainId]?.bridgeAddress;
      if (!bridgeAddress) {
        toast.error("Bridge not configured for this chain");
        return;
      }

      const parsedAmount = parseUnits(amount, tokenDecimals);
      const wagmiSourceChain = sourceChainId as SupportedChainId;

      try {
        setStatus("approving");
        toast.loading("Approving token spend...", { id: "burn-tx" });

        await writeContractAsync({
          address: tokenAddress,
          abi: ERC20_ABI,
          functionName: "approve",
          args: [bridgeAddress, parsedAmount],
          chainId: wagmiSourceChain,
        });

        setStatus("approved");
        setStatus("locking");
        toast.loading("Burning tokens on destination chain...", { id: "burn-tx" });

        const burnHash = await writeContractAsync({
          address: bridgeAddress,
          abi: UNLOCK_AND_BURN_ABI,
          functionName: "burn",
          args: [tokenAddress, parsedAmount, BigInt(destChainId), recipient ?? address],
          chainId: wagmiSourceChain,
        });

        setBurnTxHash(burnHash);
        setStatus("locked");
        toast.success("Tokens burned! Awaiting oracle to unlock...", {
          id: "burn-tx",
          duration: 5000,
        });
        setStatus("awaiting-oracle");
      } catch (err: unknown) {
        setStatus("failed");
        const message = err instanceof Error ? err.message : "Transaction failed";
        toast.error(message.slice(0, 80), { id: "burn-tx" });
      }
    },
    [address, writeContractAsync],
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setBurnTxHash(undefined);
  }, []);

  return { unlockAndBurn, status, burnTxHash, isWaiting, reset };
}
