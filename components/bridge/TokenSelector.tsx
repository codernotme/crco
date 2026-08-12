"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getTokensForChain } from "@/lib/tokens";
import { useBalances } from "@/hooks/useBalances";
import { useAccount } from "wagmi";
import { cn } from "@/lib/utils";
import type { Token } from "@/types/token";

interface TokenSelectorProps {
  chainId: number;
  selectedToken: Token | null;
  onTokenChange: (token: Token) => void;
  amount: string;
  onAmountChange: (amount: string) => void;
}

export function TokenSelector({
  chainId,
  selectedToken,
  onTokenChange,
  amount,
  onAmountChange,
}: TokenSelectorProps) {
  const { isConnected } = useAccount();
  const tokens = getTokensForChain(chainId);
  const { balances, isLoading } = useBalances(chainId);

  const getBalance = (token: Token) => {
    return balances.find((b) => b.token.address === token.address);
  };

  const handleMax = () => {
    if (!selectedToken) return;
    const bal = getBalance(selectedToken);
    if (bal) onAmountChange(bal.formatted);
  };

  return (
    <div className="space-y-2">
      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
        Token &amp; Amount
      </Label>
      <div className="rounded-xl border border-border/60 bg-card/30 p-3 space-y-3">
        {/* Token Tabs */}
        <div className="flex gap-2 flex-wrap">
          {tokens.map((token) => {
            const bal = getBalance(token);
            return (
              <button
                key={token.address}
                onClick={() => onTokenChange(token)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                  "border",
                  selectedToken?.address === token.address
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border/40 bg-card/50 text-muted-foreground hover:border-border hover:text-foreground",
                )}
              >
                <img
                  src={`https://api.dicebear.com/9.x/shapes/svg?seed=${token.symbol}`}
                  alt={token.symbol}
                  className="w-5 h-5 rounded-full"
                />
                <span className="font-bold">{token.symbol}</span>
                {isConnected && (
                  <span className="text-xs opacity-70">
                    {isLoading ? (
                      <Skeleton className="h-3 w-10" />
                    ) : (
                      `${Number(bal?.formatted ?? 0).toFixed(3)}`
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Amount Input */}
        <div className="relative">
          <Input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
            className="h-12 text-lg font-mono border-0 bg-transparent focus-visible:ring-0 px-0 pr-14"
            min="0"
            step="any"
          />
          {isConnected && selectedToken && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMax}
              className="absolute right-0 top-1/2 -translate-y-1/2 h-7 px-2 text-xs text-primary hover:text-primary/80"
            >
              MAX
            </Button>
          )}
        </div>

        {/* Balance Row */}
        {isConnected && selectedToken && (
          <div className="text-xs text-muted-foreground flex justify-between">
            <span>Balance</span>
            {isLoading ? (
              <Skeleton className="h-3 w-20" />
            ) : (
              <span className="font-mono">
                {Number(getBalance(selectedToken)?.formatted ?? 0).toFixed(4)}{" "}
                {selectedToken.symbol}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
