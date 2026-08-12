"use client";

import { useBalance } from "wagmi";
import { useAccount } from "wagmi";
import { SUPPORTED_TOKENS } from "@/lib/tokens";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import { formatUnits } from "viem";
import { CurrencyDollarIcon, WifiIcon } from "@heroicons/react/24/outline";

function BalanceRow({
  chainId,
  tokenAddress,
  tokenSymbol,
  walletAddress,
}: {
  chainId: number;
  tokenAddress: `0x${string}`;
  tokenSymbol: string;
  walletAddress: `0x${string}`;
}) {
  const chain = SUPPORTED_CHAINS[chainId];

  const { data, isLoading } = useBalance({
    address: walletAddress,
    token: tokenAddress,
    chainId,
  });

  const formatted =
    data ? Number(formatUnits(data.value, data.decimals)).toLocaleString(undefined, {
      maximumFractionDigits: 4,
    }) : "—";

  return (
    <div className="flex items-center justify-between py-3 border-b border-border/40 last:border-0">
      <div className="flex items-center gap-3">
        <img
          src={chain?.logoUrl}
          alt={chain?.name}
          className="h-7 w-7 rounded-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        <div>
          <p className="text-sm font-semibold">{chain?.shortName ?? `Chain ${chainId}`}</p>
          <p className="text-xs text-muted-foreground">{tokenSymbol}</p>
        </div>
      </div>
      {isLoading ? (
        <div className="h-5 w-20 bg-muted animate-pulse rounded" />
      ) : (
        <p className="text-sm font-bold font-mono">{formatted}</p>
      )}
    </div>
  );
}

export function BalanceWidget() {
  const { address, isConnected } = useAccount();

  if (!isConnected || !address) {
    return (
      <div className="rounded-2xl bg-card border border-border/60 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <CurrencyDollarIcon className="h-5 w-5 text-orange-500" />
          <h3 className="font-bold text-sm">Token Balances</h3>
        </div>
        <p className="text-xs text-muted-foreground">Connect wallet to view balances.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-card border border-border/60 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CurrencyDollarIcon className="h-5 w-5 text-orange-500" />
          <h3 className="font-bold text-sm">Token Balances</h3>
        </div>
        <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-500">
          <WifiIcon className="h-3 w-3" />
          Live
        </div>
      </div>

      <div>
        {SUPPORTED_TOKENS.map((token) => (
          <BalanceRow
            key={`${token.chainId}-${token.address}`}
            chainId={token.chainId}
            tokenAddress={token.address}
            tokenSymbol={token.symbol}
            walletAddress={address}
          />
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-border/40">
        <div className="flex items-center justify-between">
          {Object.values(SUPPORTED_CHAINS).map((chain) => (
            <NativeBalanceRow key={chain.id} chain={chain} address={address} />
          ))}
        </div>
      </div>
    </div>
  );
}

function NativeBalanceRow({
  chain,
  address,
}: {
  chain: { id: number; shortName: string; nativeCurrency: { symbol: string; decimals: number } };
  address: `0x${string}`;
}) {
  const { data: nativeBalance } = useBalance({ address, chainId: chain.id });
  const formatted = nativeBalance
    ? Number(formatUnits(nativeBalance.value, nativeBalance.decimals)).toLocaleString(undefined, {
        maximumFractionDigits: 4,
      })
    : "—";
  return (
    <div className="text-center">
      <p className="text-[10px] text-muted-foreground uppercase font-bold">
        {chain.shortName} Native
      </p>
      <p className="text-xs font-mono font-bold">
        {formatted} {chain.nativeCurrency.symbol}
      </p>
    </div>
  );
}
