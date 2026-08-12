"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  HomeIcon,
  ArrowsRightLeftIcon,
  ClockIcon,
  CurrencyDollarIcon,
  Bars3Icon,
  XMarkIcon,
  ArrowRightStartOnRectangleIcon,
} from "@heroicons/react/24/outline";
import {
  HomeIcon as HomeSolid,
  ArrowsRightLeftIcon as BridgeSolid,
  ClockIcon as HistorySolid,
  CurrencyDollarIcon as BalanceSolid,
} from "@heroicons/react/24/solid";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAccount } from "wagmi";

const NAV_ITEMS = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: HomeIcon,
    iconSolid: HomeSolid,
  },
  {
    label: "Bridge",
    href: "/bridge",
    icon: ArrowsRightLeftIcon,
    iconSolid: BridgeSolid,
  },
  {
    label: "History",
    href: "/dashboard/history",
    icon: ClockIcon,
    iconSolid: HistorySolid,
  },
  {
    label: "Balances",
    href: "/dashboard/balances",
    icon: CurrencyDollarIcon,
    iconSolid: BalanceSolid,
  },
];

export function DashboardSidebar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { address } = useAccount();

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* ── Desktop Sidebar ─────────────────────────────────────────────── */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-border/60 bg-card min-h-screen sticky top-0">
        <div className="p-6 border-b border-border/60">
          <Link href="/">
            <Logo size="sm" showTagline={false} />
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = isActive ? item.iconSolid : item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all",
                  isActive
                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border/60">
          <div className="rounded-xl bg-muted/50 p-3 space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Connected Wallet
            </p>
            <p className="text-xs font-mono text-foreground truncate">
              {address
                ? `${address.slice(0, 6)}…${address.slice(-4)}`
                : "Not connected"}
            </p>
          </div>
          <Link
            href="/"
            className="mt-3 flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors px-1"
          >
            <ArrowRightStartOnRectangleIcon className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </aside>

      {/* ── Mobile Header ───────────────────────────────────────────────── */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-border/60 bg-card sticky top-0 z-40">
        <Link href="/">
          <Logo size="sm" showTagline={false} />
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-xl hover:bg-muted transition-colors"
          aria-label="Open navigation"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>

      {/* ── Mobile Drawer ───────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 bg-card flex flex-col h-full shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-border/60">
              <Logo size="sm" showTagline={false} />
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-xl hover:bg-muted"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                const Icon = isActive ? item.iconSolid : item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
                      isActive
                        ? "bg-orange-500 text-white"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>

      {/* ── Mobile Bottom Tab Bar ───────────────────────────────────────── */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border/60 flex">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = isActive ? item.iconSolid : item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex-1 flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition-colors",
                isActive ? "text-orange-500" : "text-muted-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
