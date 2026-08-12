import { BridgeCard } from "@/components/bridge/BridgeCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bridge",
  description: "Bridge tokens cross-chain between Polygon Amoy and Ethereum Sepolia.",
};

export default function BridgePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-10 space-y-2">
        <h1 className="text-4xl font-bold">Bridge</h1>
        <p className="text-muted-foreground">
          Transfer tokens across chains securely via lock-and-mint or
          unlock-and-burn.
        </p>
      </div>
      <BridgeCard />
    </div>
  );
}
