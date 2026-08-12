"use client";

import { useConvexAuth } from "@/hooks/useConvexAuth";
import { ShieldExclamationIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface AdminGateProps {
  children: React.ReactNode;
}

export function AdminGate({ children }: AdminGateProps) {
  const { isAdmin, isConnected, convexUser } = useConvexAuth();

  if (!isConnected) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center">
        <ShieldExclamationIcon className="h-16 w-16 text-orange-500" />
        <h2 className="text-2xl font-extrabold">Authentication Required</h2>
        <p className="text-muted-foreground">Connect your wallet to access the admin panel.</p>
      </div>
    );
  }

  if (convexUser === undefined) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center">
        <div className="h-20 w-20 rounded-full bg-red-500/10 flex items-center justify-center">
          <ShieldExclamationIcon className="h-10 w-10 text-red-500" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold">Access Denied</h2>
          <p className="text-muted-foreground max-w-sm">
            You do not have admin privileges. Contact the protocol team if you
            believe this is an error.
          </p>
        </div>
        <Button render={<Link href="/" />} className="rounded-full">
          Back to Home
        </Button>
      </div>
    );
  }

  return <>{children}</>;
}
