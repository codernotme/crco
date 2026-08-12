import { cn } from "@/lib/utils";
import { CopyButton } from "./CopyButton";

interface AddressDisplayProps {
  address: string;
  chars?: number;
  className?: string;
  showCopy?: boolean;
}

export function AddressDisplay({
  address,
  chars = 6,
  className,
  showCopy = true,
}: AddressDisplayProps) {
  const truncated = `${address.slice(0, chars + 2)}...${address.slice(-4)}`;

  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      <span className="font-mono text-sm">{truncated}</span>
      {showCopy && <CopyButton value={address} />}
    </span>
  );
}
