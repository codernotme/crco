import type { ChainConfig } from "@/types/chain";

export const SUPPORTED_CHAINS: Record<number, ChainConfig> = {
  80002: {
    id: 80002,
    name: "Polygon Amoy",
    shortName: "Amoy",
    nativeCurrency: { name: "MATIC", symbol: "MATIC", decimals: 18 },
    rpcUrl:
      process.env.NEXT_PUBLIC_AMOY_RPC_URL ||
      "https://rpc-amoy.polygon.technology",
    blockExplorer: "https://amoy.polygonscan.com",
    logoUrl: "/chains/polygon.svg",
    color: "#8247e5",
    testnet: true,
    bridgeAddress: (process.env.NEXT_PUBLIC_AMOY_BRIDGE_ADDRESS ||
      "0x0000000000000000000000000000000000000000") as `0x${string}`,
  },
  11155111: {
    id: 11155111,
    name: "Sepolia",
    shortName: "Sepolia",
    nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
    rpcUrl:
      process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL || "https://rpc.sepolia.org",
    blockExplorer: "https://sepolia.etherscan.io",
    logoUrl: "/chains/ethereum.svg",
    color: "#627eea",
    testnet: true,
    bridgeAddress: (process.env.NEXT_PUBLIC_SEPOLIA_BRIDGE_ADDRESS ||
      "0x0000000000000000000000000000000000000000") as `0x${string}`,
  },
};

export const CHAIN_IDS = {
  AMOY: 80002,
  SEPOLIA: 11155111,
} as const;

export const DEFAULT_SOURCE_CHAIN = CHAIN_IDS.AMOY;
export const DEFAULT_DEST_CHAIN = CHAIN_IDS.SEPOLIA;

export function getChain(chainId: number): ChainConfig | undefined {
  return SUPPORTED_CHAINS[chainId];
}

export function getOppositeChain(chainId: number): number {
  if (chainId === CHAIN_IDS.AMOY) return CHAIN_IDS.SEPOLIA;
  return CHAIN_IDS.AMOY;
}
