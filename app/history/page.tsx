"use client";

import { useTxHistory } from "@/hooks/useTxHistory";
import { useAccount } from "wagmi";
import { ConnectButton } from "@/components/wallet/ConnectButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AddressDisplay } from "@/components/shared/AddressDisplay";
import { ChainIcon } from "@/components/shared/ChainIcon";
import { formatDistanceToNow } from "date-fns";
import type { TxStatus } from "@/types/bridge";
import { ClockIcon } from "@heroicons/react/24/outline";

const STATUS_VARIANT: Record<TxStatus, "default" | "secondary" | "destructive"> = {
  idle: "secondary",
  approving: "secondary",
  approved: "secondary",
  locking: "secondary",
  locked: "default",
  "awaiting-oracle": "secondary",
  minting: "default",
  complete: "default",
  failed: "destructive",
};

export default function HistoryPage() {
  const { isConnected } = useAccount();
  const { data: txs, isLoading } = useTxHistory();

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center gap-4 text-center">
        <ClockIcon  className="text-muted-foreground" />
        <h1 className="text-2xl font-bold">Transaction History</h1>
        <p className="text-muted-foreground">
          Connect your wallet to view your bridge transactions.
        </p>
        <ConnectButton />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Transaction History</h1>
        <p className="text-muted-foreground mt-1">Your cross-chain bridge transfers</p>
      </div>

      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <ClockIcon className="h-5 w-5" />
            Recent Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : !txs || txs.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ClockIcon  className="mx-auto mb-3 opacity-40" />
              <p>No bridge transactions yet.</p>
              <p className="text-sm mt-1">Your transfers will appear here.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tx Hash</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {txs.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell>
                      <AddressDisplay address={tx.txHash} chars={4} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <ChainIcon chainId={tx.sourceChainId} size={16} />
                        <span className="text-muted-foreground text-xs">→</span>
                        <ChainIcon chainId={tx.destinationChainId} size={16} />
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {tx.amount} {tx.tokenSymbol}
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[tx.status]}>
                        {tx.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {formatDistanceToNow(tx.timestamp, { addSuffix: true })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
