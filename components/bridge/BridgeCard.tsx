"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NetworkSelector } from "./NetworkSelector";
import { TokenSelector } from "./TokenSelector";
import { RouteVisualizer } from "./RouteVisualizer";
import { BridgeStats } from "./BridgeStats";
import { BridgeButton } from "./BridgeButton";
import { useLockAndMint } from "@/hooks/useLockAndMint";
import { useUnlockAndBurn } from "@/hooks/useUnlockAndBurn";
import { DEFAULT_SOURCE_CHAIN, DEFAULT_DEST_CHAIN } from "@/lib/chains";
import { getTokensForChain } from "@/lib/tokens";
import { Logo } from "@/components/ui/Logo";
import type { Token } from "@/types/token";
import { LockClosedIcon, FireIcon } from "@heroicons/react/24/outline";

type BridgeMode = "lock-mint" | "unlock-burn";

export function BridgeCard() {
  const [mode, setMode] = useState<BridgeMode>("lock-mint");
  // Use number (not literal union) to avoid setState type conflicts
  const [sourceChainId, setSourceChainId] = useState<number>(DEFAULT_SOURCE_CHAIN);
  const [destChainId, setDestChainId] = useState<number>(DEFAULT_DEST_CHAIN);
  const [selectedToken, setSelectedToken] = useState<Token | null>(
    () => getTokensForChain(DEFAULT_SOURCE_CHAIN)[0] ?? null,
  );
  const [amount, setAmount] = useState("");

  const { lockAndMint, status: lockStatus } = useLockAndMint();
  const { unlockAndBurn, status: burnStatus } = useUnlockAndBurn();

  const handleSwapChains = () => {
    const prev = sourceChainId;
    setSourceChainId(destChainId);
    setDestChainId(prev);
    setSelectedToken(getTokensForChain(destChainId)[0] ?? null);
  };

  const handleBridge = useCallback(async () => {
    if (!selectedToken || !amount) return;

    if (mode === "lock-mint") {
      await lockAndMint({
        tokenAddress: selectedToken.address,
        tokenDecimals: selectedToken.decimals,
        amount,
        sourceChainId,
        destChainId,
      });
    } else {
      await unlockAndBurn({
        tokenAddress: selectedToken.address,
        tokenDecimals: selectedToken.decimals,
        amount,
        sourceChainId,
        destChainId,
      });
    }
  }, [selectedToken, amount, mode, lockAndMint, unlockAndBurn, sourceChainId, destChainId]);

  const isDisabled = !selectedToken || !amount || Number(amount) <= 0;

  return (
    <Card className="w-full max-w-lg mx-auto border-border/60 bg-card/80 backdrop-blur-sm shadow-2xl shadow-black/20">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Logo showWordmark={false} className="h-6 w-6" />
          Causeway Bridge
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Tabs value={mode} onValueChange={(v) => setMode(v as BridgeMode)}>
          <TabsList className="w-full">
            <TabsTrigger value="lock-mint" className="flex-1 gap-1.5">
              <LockClosedIcon className="h-5 w-5" />
              Lock &amp; Mint
            </TabsTrigger>
            <TabsTrigger value="unlock-burn" className="flex-1 gap-1.5">
              <FireIcon className="h-5 w-5" />
              Unlock &amp; Burn
            </TabsTrigger>
          </TabsList>

          <TabsContent value="lock-mint" className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <NetworkSelector
                label="From"
                value={sourceChainId}
                onChange={(id) => {
                  setSourceChainId(id);
                  setSelectedToken(getTokensForChain(id)[0] ?? null);
                }}
                exclude={destChainId}
              />
              <NetworkSelector
                label="To"
                value={destChainId}
                onChange={(id) => setDestChainId(id)}
                exclude={sourceChainId}
              />
            </div>

            <RouteVisualizer
              sourceChainId={sourceChainId}
              destChainId={destChainId}
              amount={amount || undefined}
              tokenSymbol={selectedToken?.symbol}
            />

            <TokenSelector
              chainId={sourceChainId}
              selectedToken={selectedToken}
              onTokenChange={setSelectedToken}
              amount={amount}
              onAmountChange={setAmount}
            />

            <BridgeStats />

            <BridgeButton
              status={lockStatus}
              disabled={isDisabled}
              onClick={handleBridge}
            />
          </TabsContent>

          <TabsContent value="unlock-burn" className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <NetworkSelector
                label="Burn On"
                value={destChainId}
                onChange={(id) => setDestChainId(id)}
                exclude={sourceChainId}
              />
              <NetworkSelector
                label="Unlock On"
                value={sourceChainId}
                onChange={(id) => {
                  setSourceChainId(id);
                  setSelectedToken(getTokensForChain(id)[0] ?? null);
                }}
                exclude={destChainId}
              />
            </div>

            <RouteVisualizer
              sourceChainId={destChainId}
              destChainId={sourceChainId}
              amount={amount || undefined}
              tokenSymbol={selectedToken?.symbol}
            />

            <TokenSelector
              chainId={destChainId}
              selectedToken={selectedToken}
              onTokenChange={setSelectedToken}
              amount={amount}
              onAmountChange={setAmount}
            />

            <BridgeStats />

            <BridgeButton
              status={burnStatus}
              disabled={isDisabled}
              onClick={handleBridge}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
