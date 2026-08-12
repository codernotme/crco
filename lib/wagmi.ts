"use client";

import { http, createConfig } from "wagmi";
import { polygonAmoy, sepolia } from "wagmi/chains";
import { coinbaseWallet, injected, walletConnect } from "wagmi/connectors";

const projectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "causeway-bridge";

export const wagmiConfig = createConfig({
  chains: [polygonAmoy, sepolia],
  connectors: [
    injected(),
    coinbaseWallet({ appName: "Causeway Bridge" }),
    walletConnect({ projectId }),
  ],
  transports: {
    [polygonAmoy.id]: http(
      process.env.NEXT_PUBLIC_AMOY_RPC_URL ||
        "https://rpc-amoy.polygon.technology",
    ),
    [sepolia.id]: http(
      process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL || "https://rpc.sepolia.org",
    ),
  },
  ssr: true,
});

declare module "wagmi" {
  interface Register {
    config: typeof wagmiConfig;
  }
}
