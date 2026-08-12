import { SUPPORTED_CHAINS } from "@/lib/chains";
import { ChainIcon } from "@/components/shared/ChainIcon";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";
import { LockClosedIcon, FireIcon, CheckCircleIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "About Us — Causeway Bridge",
  description: "Learn how Causeway Bridge works — lock-and-mint, unlock-and-burn, and proof verification.",
};

const STEPS_LOCK_MINT = [
  { icon: LockClosedIcon, label: "Lock tokens on source chain" },
  { icon: CheckCircleIcon, label: "Oracle validates & emits proof" },
  { icon: FireIcon, label: "Mint equivalent tokens on destination" },
];

const STEPS_UNLOCK_BURN = [
  { icon: FireIcon, label: "Burn bridged tokens on destination" },
  { icon: CheckCircleIcon, label: "Oracle validates & generates proof" },
  { icon: LockClosedIcon, label: "Unlock original tokens on source" },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl space-y-16">
      <div>
        <h1 className="text-4xl font-bold mb-3">About Causeway Bridge</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Causeway Bridge is an open-source, trustless cross-chain bridge built with
          Solidity smart contracts. It enables secure token transfers between
          EVM-compatible networks using cryptographic proof verification.
        </p>
      </div>

      {/* Workflows */}
      <div className="space-y-10">
        <h2 className="text-2xl font-bold">How It Works</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Lock & Mint */}
          <Card className="border-border/60 bg-card/50">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center gap-2">
                <LockClosedIcon  className="text-primary" />
                <h3 className="font-semibold text-lg">Lock &amp; Mint</h3>
                <Badge variant="secondary" className="text-xs">Source → Destination</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Tokens are locked on the source chain. The oracle validates the
                lock event and the bridge mints equivalent tokens on the
                destination chain.
              </p>
              <div className="space-y-2">
                {STEPS_LOCK_MINT.map(({ icon: Icon, label }, i) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                      {i + 1}
                    </span>
                    <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="text-sm">{label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Unlock & Burn */}
          <Card className="border-border/60 bg-card/50">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center gap-2">
                <FireIcon  className="text-orange-400" />
                <h3 className="font-semibold text-lg">Unlock &amp; Burn</h3>
                <Badge variant="secondary" className="text-xs">Return Flow</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Bridged tokens on the destination chain are burned. The oracle
                generates a proof and the original tokens are unlocked on the
                source chain.
              </p>
              <div className="space-y-2">
                {STEPS_UNLOCK_BURN.map(({ icon: Icon, label }, i) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-400/10 text-orange-400 text-xs font-bold">
                      {i + 1}
                    </span>
                    <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="text-sm">{label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Supported Networks */}
      <div className="space-y-5">
        <h2 className="text-2xl font-bold">Supported Networks</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {Object.values(SUPPORTED_CHAINS).map((chain) => (
            <div
              key={chain.id}
              className="flex items-center gap-4 rounded-xl border border-border/50 bg-card/40 p-4"
            >
              <ChainIcon chainId={chain.id} size={40} />
              <div>
                <p className="font-semibold">{chain.name}</p>
                <p className="text-sm text-muted-foreground">
                  Chain ID: {chain.id}
                </p>
                <a
                  href={chain.blockExplorer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline inline-flex items-center gap-0.5"
                >
                  Block Explorer <ArrowRightIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contracts */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Smart Contracts</h2>
        <div className="rounded-xl border border-border/50 bg-card/40 divide-y divide-border/30">
          {[
            { name: "LockAndMintV2", desc: "Locks tokens on source, mints on destination" },
            { name: "UnlockAndBurnV2", desc: "Burns bridged tokens, unlocks originals" },
            { name: "BridgeOracle", desc: "Validates cross-chain events and emits proofs" },
            { name: "BridgeValidator", desc: "Merkle proof verification for bridge transactions" },
            { name: "CrossChainBridge", desc: "Core routing and coordination contract" },
          ].map(({ name, desc }) => (
            <div key={name} className="px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-mono font-semibold text-sm">{name}.sol</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
              <Badge variant="outline" className="text-xs">Solidity</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
