"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChainIcon } from "@/components/shared/ChainIcon";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import { Label } from "@/components/ui/label";

interface NetworkSelectorProps {
  label: string;
  value: number;
  onChange: (chainId: number) => void;
  exclude?: number;
}

export function NetworkSelector({
  label,
  value,
  onChange,
  exclude,
}: NetworkSelectorProps) {
  const chains = Object.values(SUPPORTED_CHAINS).filter(
    (c) => c.id !== exclude,
  );

  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground uppercase tracking-wide">
        {label}
      </Label>
      <Select
        value={String(value)}
        onValueChange={(v) => onChange(Number(v))}
      >
        <SelectTrigger className="h-11 border-border/60 bg-card/50">
          <SelectValue>
            <ChainIcon chainId={value} size={20} showName />
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {chains.map((chain) => (
            <SelectItem key={chain.id} value={String(chain.id)}>
              <ChainIcon chainId={chain.id} size={18} showName />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
