import Image from "next/image";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import { cn } from "@/lib/utils";

interface ChainIconProps {
  chainId: number;
  size?: number;
  className?: string;
  showName?: boolean;
}



export function ChainIcon({
  chainId,
  size = 24,
  className,
  showName = false,
}: ChainIconProps) {
  const chain = SUPPORTED_CHAINS[chainId];
  if (!chain) return null;

  return (
    <span
      className={cn("inline-flex items-center gap-1.5", className)}
      title={chain.name}
    >
      <img
        src={`https://api.dicebear.com/9.x/shapes/svg?seed=${chain.name}`}
        alt={chain.name}
        width={size}
        height={size}
        className="rounded-full"
        style={{
          border: `1.5px solid ${chain.color}55`,
        }}
      />
      {showName && (
        <span className="text-sm font-medium">{chain.shortName}</span>
      )}
    </span>
  );
}
