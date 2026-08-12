"use client";

import { useAccount } from "wagmi";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/Logo";

interface AuthGateProps {
  children: React.ReactNode;
  message?: string;
}

export function AuthGate({ children, message }: AuthGateProps) {
  const { isConnected } = useAccount();

  if (isConnected) return <>{children}</>;

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center">
      <Logo size="lg" />
      <div className="space-y-2">
        <h2 className="text-2xl font-extrabold">Connect Your Wallet</h2>
        <p className="text-muted-foreground max-w-sm">
          {message ?? "Connect your wallet to access your personal dashboard."}
        </p>
      </div>
      <div className="flex items-center gap-2 text-sm text-orange-500 font-semibold">
        <ArrowRightIcon className="h-4 w-4" />
        <span>Use the &quot;Connect Wallet&quot; button in the top navigation</span>
      </div>
    </div>
  );
}
