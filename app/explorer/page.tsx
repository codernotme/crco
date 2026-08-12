import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChainIcon } from "@/components/shared/ChainIcon";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import type { Metadata } from "next";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Explorer",
  description: "View cross-chain bridge activity and chain statistics.",
};

export default function ExplorerPage() {
  const chains = Object.values(SUPPORTED_CHAINS);

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <MagnifyingGlassIcon className="h-5 w-5" />
          Cross-Chain Explorer
        </h1>
        <p className="text-muted-foreground mt-1">
          Live bridge activity and chain metrics
        </p>
      </div>

      {/* Chain Stats */}
      <div className="grid sm:grid-cols-2 gap-5 mb-10">
        {chains.map((chain) => (
          <Card key={chain.id} className="border-border/60 bg-card/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <ChainIcon chainId={chain.id} size={24} />
                {chain.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="space-y-0.5">
                  <p className="text-muted-foreground text-xs">Bridge Address</p>
                  <p className="font-mono text-xs truncate">{chain.bridgeAddress}</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-muted-foreground text-xs">Explorer</p>
                  <a
                    href={chain.blockExplorer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                  >
                    {new URL(chain.blockExplorer).hostname}
                  </a>
                </div>
              </div>

              {/* Placeholder for live activity */}
              <div className="rounded-lg bg-muted/30 p-3 text-center text-xs text-muted-foreground">
                Live event feed — connect subgraph or RPC event watcher
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity Placeholder */}
      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Recent Bridge Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <MagnifyingGlassIcon  className="mx-auto mb-3 opacity-40" />
            <p>Connect a subgraph or RPC event indexer to see live activity.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
