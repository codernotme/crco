"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AddressDisplay } from "@/components/shared/AddressDisplay";
import { cn } from "@/lib/utils";
import { WalletIcon, ArrowLeftOnRectangleIcon } from "@heroicons/react/24/outline";

const WALLET_ICONS: Record<string, string> = {
  MetaMask: "🦊",
  "Coinbase Wallet": "🔵",
  WalletConnect: "🔗",
  Injected: "💼",
};

export function ConnectButton({ className }: { className?: string }) {
  const { address, isConnected } = useAccount();
  const { connectors, connect, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const [open, setOpen] = useState(false);

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className={cn(
            "gap-2 border-border/60 bg-card/50 backdrop-blur-sm",
            "hover:bg-accent hover:border-primary/40",
            className,
          )}
          onClick={() => disconnect()}
        >
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <AddressDisplay address={address} showCopy={false} />
          <ArrowLeftOnRectangleIcon  className="text-muted-foreground" />
        </Button>
      </div>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* base-ui DialogTrigger uses render prop, not asChild */}
      <DialogTrigger
        render={
          <Button
            size="sm"
            className={cn(
              "gap-2 bg-primary hover:bg-primary/90",
              "shadow-lg shadow-primary/20",
              className,
            )}
          >
            <WalletIcon className="h-5 w-5" />
            Connect Wallet
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <WalletIcon className="h-5 w-5" />
            Connect Wallet
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-2 pt-2">
          {connectors.map((connector) => (
            <Button
              key={connector.uid}
              variant="outline"
              className="w-full justify-start gap-3 h-12 text-left hover:bg-accent hover:border-primary/40"
              disabled={isPending}
              onClick={() => {
                connect({ connector });
                setOpen(false);
              }}
            >
              <span className="text-xl">
                {WALLET_ICONS[connector.name] || "🔌"}
              </span>
              <span className="font-medium">{connector.name}</span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
