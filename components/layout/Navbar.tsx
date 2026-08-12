"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ConnectButton } from "@/components/wallet/ConnectButton";
import { NetworkBadge } from "@/components/wallet/NetworkBadge";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { useConvexAuth } from "@/hooks/useConvexAuth";
import { Squares2X2Icon } from "@heroicons/react/24/outline";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/about", label: "About Us" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { isConnected, isAdmin } = useConvexAuth();

  return (
    <header className="sticky top-0 z-50 w-full py-3 px-4 transition-all">
      <div className="container mx-auto flex h-14 items-center justify-between px-6 rounded-full border border-border/50 bg-background/85 backdrop-blur-xl shadow-sm">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center hover:opacity-90 transition-opacity"
        >
          <Logo size="sm" showTagline={false} />
        </Link>

        {/* Center Pill Nav Bar */}
        <nav className="hidden md:flex items-center gap-1 bg-muted/60 p-1.5 rounded-full border border-border/40">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200",
                pathname === href
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/50",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-3">
          <NetworkBadge />
          {isConnected && (
            <Link
              href={isAdmin ? "/admin" : "/dashboard"}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold border border-border/60 text-foreground hover:bg-muted transition-colors"
            >
              <Squares2X2Icon className="h-3.5 w-3.5" />
              {isAdmin ? "Admin" : "Dashboard"}
            </Link>
          )}
          <Link
            href="/bridge"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-semibold text-white bg-orange-500 hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/20"
          >
            Launch Bridge
          </Link>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}
