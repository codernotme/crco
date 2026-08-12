export type BridgeDirection = "lock-and-mint" | "unlock-and-burn";
export type TxStatus =
  | "idle"
  | "approving"
  | "approved"
  | "locking"
  | "locked"
  | "awaiting-oracle"
  | "minting"
  | "complete"
  | "failed";

export interface BridgeRoute {
  sourceChainId: number;
  destinationChainId: number;
  tokenAddress: `0x${string}`;
  amount: bigint;
  direction: BridgeDirection;
  estimatedGas?: bigint;
  estimatedTimeMs?: number;
}

export interface BridgeTx {
  id: string;
  txHash: `0x${string}`;
  sourceChainId: number;
  destinationChainId: number;
  tokenSymbol: string;
  tokenAddress: `0x${string}`;
  amount: string;
  direction: BridgeDirection;
  status: TxStatus;
  sender: `0x${string}`;
  recipient: `0x${string}`;
  timestamp: number;
  proof?: `0x${string}`;
  completionTxHash?: `0x${string}`;
}

export interface BridgeStats {
  tvlUsd: string;
  volume24hUsd: string;
  totalTransactions: number;
  activeTransfers: number;
  supportedChains: number;
  supportedTokens: number;
}
