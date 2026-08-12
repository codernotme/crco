import type { Token } from "@/types/token";
import { CHAIN_IDS } from "./chains";

export const SUPPORTED_TOKENS: Token[] = [
  {
    address: (process.env.NEXT_PUBLIC_AMOY_TOKEN_ADDRESS ||
      "0x0000000000000000000000000000000000000001") as `0x${string}`,
    chainId: CHAIN_IDS.AMOY,
    symbol: "CSWY",
    name: "Causeway Token",
    decimals: 18,
    logoUrl: "/tokens/causeway.svg",
    type: "ERC20",
  },
  {
    address: (process.env.NEXT_PUBLIC_SEPOLIA_TOKEN_ADDRESS ||
      "0x0000000000000000000000000000000000000001") as `0x${string}`,
    chainId: CHAIN_IDS.SEPOLIA,
    symbol: "CSWY",
    name: "Causeway Token (Bridged)",
    decimals: 18,
    logoUrl: "/tokens/causeway.svg",
    type: "ERC20",
  },
];

export function getTokensForChain(chainId: number): Token[] {
  return SUPPORTED_TOKENS.filter((t) => t.chainId === chainId);
}

export function getTokenByAddress(
  address: string,
  chainId: number,
): Token | undefined {
  return SUPPORTED_TOKENS.find(
    (t) =>
      t.address.toLowerCase() === address.toLowerCase() &&
      t.chainId === chainId,
  );
}
