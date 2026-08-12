export type TokenType = "ERC20" | "ERC721";

export interface Token {
  address: `0x${string}`;
  chainId: number;
  symbol: string;
  name: string;
  decimals: number;
  logoUrl: string;
  type: TokenType;
}

export interface TokenBalance {
  token: Token;
  balance: bigint;
  formatted: string;
  usdValue?: string;
}
