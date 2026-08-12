import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  showWordmark?: boolean;
  showTagline?: boolean;
  wordmarkText?: string;
  size?: "sm" | "md" | "lg";
  iconClassName?: string;
}

export function Logo({
  className,
  iconClassName,
  showWordmark = true,
  showTagline = true,
  wordmarkText = "CAUSEWAY",
  size = "md",
  ...props
}: LogoProps) {
  const iconSizes = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  const wordmarkSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)} {...props}>
      {/* True-circle "C" — center (16,16), r=10, 270° sweep, exact tangent control points */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("text-primary flex-shrink-0", iconSizes[size], iconClassName)}
      >
        {/* Main arc: top node -> left node -> bottom node, true circular geometry */}
        <path
          d="M23.07 8.93 C16.77 2.63, 6 7.09, 6 16 C6 24.91, 16.77 29.37, 23.07 23.07"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Main nodes — all exactly on the r=10 circle */}
        <circle cx="23.07" cy="8.93" r="4.5" fill="currentColor" />
        <circle cx="6" cy="16" r="4.5" fill="currentColor" />
        <circle cx="23.07" cy="23.07" r="4.5" fill="currentColor" />

        {/* Inner cutout for nodes to look like rings */}
        <circle cx="23.07" cy="8.93" r="1.5" fill="var(--background)" />
        <circle cx="6" cy="16" r="1.5" fill="var(--background)" />
        <circle cx="23.07" cy="23.07" r="1.5" fill="var(--background)" />

        {/* Dotted extension / small node */}
        <circle cx="30" cy="3" r="2" fill="currentColor" />
        <path
          d="M26 6 L28.5 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="2 2"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col justify-center leading-none">
          <span className={cn("font-extrabold tracking-tight text-foreground", wordmarkSizes[size])}>
            {wordmarkText}
          </span>
          {showTagline && (
            <span
              className="text-[0.55rem] font-bold text-primary tracking-[0.2em] mt-1"
              style={{ fontVariantCaps: "all-small-caps" }}
            >
              CONNECT • CROSS • ARRIVE
            </span>
          )}
        </div>
      )}
    </div>
  );
}