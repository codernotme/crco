export interface ChainConfig {
  id: number;
  name: string;
  shortName: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  rpcUrl: string;
  blockExplorer: string;
  logoUrl: string;
  color: string;
  testnet: boolean;
  bridgeAddress: `0x${string}`;
}

export type SupportedChainId = 80002 | 11155111; // Amoy | Sepolia
