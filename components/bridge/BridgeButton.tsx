"use client";

import { Button } from "@/components/ui/button";
import { useAccount } from "wagmi";
import { ConnectButton } from "@/components/wallet/ConnectButton";
import type { TxStatus } from "@/types/bridge";
import { cn } from "@/lib/utils";
import { ArrowsRightLeftIcon, ArrowPathIcon } from "@heroicons/react/24/outline";

interface BridgeButtonProps {
  status: TxStatus;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
}

const STATUS_LABELS: Record<TxStatus, string> = {
  idle: "Bridge Tokens",
  approving: "Approving...",
  approved: "Approval Complete",
  locking: "Locking Tokens...",
  locked: "Tokens Locked",
  "awaiting-oracle": "Awaiting Oracle...",
  minting: "Minting Tokens...",
  complete: "Bridge Complete ✓",
  failed: "Try Again",
};

const ACTIVE_STATUSES: TxStatus[] = [
  "approving",
  "locking",
  "awaiting-oracle",
  "minting",
];

export function BridgeButton({
  status,
  disabled,
  onClick,
  className,
}: BridgeButtonProps) {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return <ConnectButton className="w-full" />;
  }

  const isActive = ACTIVE_STATUSES.includes(status);
  const isComplete = status === "complete";

  return (
    <Button
      size="lg"
      className={cn(
        "w-full gap-2 font-semibold h-12",
        "bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20",
        "transition-all duration-200",
        isComplete && "bg-green-600 hover:bg-green-600/90 shadow-green-600/20",
        className,
      )}
      disabled={disabled || isActive}
      onClick={onClick}
    >
      {isActive ? (
        <ArrowPathIcon className="h-4 w-4 animate-spin" />
      ) : (
        <ArrowsRightLeftIcon className="h-5 w-5" />
      )}
      {STATUS_LABELS[status]}
    </Button>
  );
}
