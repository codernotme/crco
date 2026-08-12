"use client";

import {
  useWriteContract,
  useWaitForTransactionReceipt,
  useAccount,
} from "wagmi";
import { parseUnits } from "viem";
import { useState, useCallback } from "react";
import { LOCK_AND_MINT_ABI, ERC20_ABI } from "@/lib/contracts";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import { toast } from "sonner";
import type { TxStatus } from "@/types/bridge";
import type { SupportedChainId } from "@/types/chain";

interface LockAndMintParams {
  tokenAddress: `0x${string}`;
  tokenDecimals: number;
  amount: string;
  sourceChainId: number;
  destChainId: number;
  recipient?: `0x${string}`;
}

export function useLockAndMint() {
  const { address } = useAccount();
  const [status, setStatus] = useState<TxStatus>("idle");
  const [lockTxHash, setLockTxHash] = useState<`0x${string}` | undefined>();

  const { writeContractAsync } = useWriteContract();

  const { isLoading: isWaiting } = useWaitForTransactionReceipt({
    hash: lockTxHash,
    query: { enabled: !!lockTxHash },
  });

  const lockAndMint = useCallback(
    async ({
      tokenAddress,
      tokenDecimals,
      amount,
      sourceChainId,
      destChainId,
      recipient,
    }: LockAndMintParams) => {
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
        toast.loading("Approving token spend...", { id: "bridge-tx" });

        await writeContractAsync({
          address: tokenAddress,
          abi: ERC20_ABI,
          functionName: "approve",
          args: [bridgeAddress, parsedAmount],
          chainId: wagmiSourceChain,
        });

        setStatus("approved");
        setStatus("locking");
        toast.loading("Locking tokens on source chain...", { id: "bridge-tx" });

        const lockHash = await writeContractAsync({
          address: bridgeAddress,
          abi: LOCK_AND_MINT_ABI,
          functionName: "lock",
          args: [tokenAddress, parsedAmount, BigInt(destChainId), recipient ?? address],
          chainId: wagmiSourceChain,
        });

        setLockTxHash(lockHash);
        setStatus("locked");
        toast.success("Tokens locked! Awaiting oracle confirmation...", {
          id: "bridge-tx",
          duration: 5000,
        });
        setStatus("awaiting-oracle");
      } catch (err: unknown) {
        setStatus("failed");
        const message = err instanceof Error ? err.message : "Transaction failed";
        toast.error(message.slice(0, 80), { id: "bridge-tx" });
      }
    },
    [address, writeContractAsync],
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setLockTxHash(undefined);
  }, []);

  return { lockAndMint, status, lockTxHash, isWaiting, reset };
}
