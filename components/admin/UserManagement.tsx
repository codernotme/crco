"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useConvexAuth } from "@/hooks/useConvexAuth";
import {
  ShieldCheckIcon,
  UserIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import type { Id } from "@/convex/_generated/dataModel";

export function UserManagement() {
  const { walletAddress } = useConvexAuth();
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const users = useQuery(
    api.users.listAllUsers,
    walletAddress ? { walletAddress, limit: 100 } : "skip",
  );

  const updateRole = useMutation(api.users.updateUserRole);

  const filtered = users?.filter((u) =>
    u.walletAddress?.toLowerCase().includes(search.toLowerCase()),
  );

  const handleRoleToggle = async (userId: Id<"users">, currentRole: string) => {
    if (!walletAddress) return;
    const newRole = currentRole === "admin" ? "user" : "admin";
    setUpdatingId(userId);
    try {
      await updateRole({ adminWallet: walletAddress, targetUserId: userId, newRole });
      toast.success(`Role updated to ${newRole}`);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setUpdatingId(null);
    }
  };

  const isLoading = users === undefined;

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <MagnifyingGlassIcon className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by wallet address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/30 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-border/60 bg-card overflow-hidden shadow-sm">
        {/* Header */}
        <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-border/60 bg-muted/30">
          <p className="col-span-5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Wallet</p>
          <p className="col-span-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Role</p>
          <p className="col-span-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground hidden sm:block">Transactions</p>
          <p className="col-span-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground hidden md:block">Last Seen</p>
          <p className="col-span-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Action</p>
        </div>

        {/* Rows */}
        {isLoading ? (
          <div className="space-y-px">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-14 bg-muted/30 animate-pulse" />
            ))}
          </div>
        ) : !filtered || filtered.length === 0 ? (
          <div className="py-12 text-center">
            <UserIcon className="h-10 w-10 text-muted-foreground/30 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No users found</p>
          </div>
        ) : (
          <div>
            {filtered.map((user, i) => (
              <div
                key={user._id}
                className={cn(
                  "grid grid-cols-12 gap-4 px-4 py-3 items-center",
                  i % 2 === 0 ? "bg-transparent" : "bg-muted/10",
                )}
              >
                {/* Wallet */}
                <div className="col-span-5 flex items-center gap-2 min-w-0">
                  <div className="h-7 w-7 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0">
                    <UserIcon className="h-3.5 w-3.5 text-orange-500" />
                  </div>
                  <p className="text-xs font-mono truncate text-foreground">
                    {user.walletAddress
                      ? `${user.walletAddress.slice(0, 8)}…${user.walletAddress.slice(-6)}`
                      : "—"}
                  </p>
                </div>

                {/* Role */}
                <div className="col-span-2">
                  <span
                    className={cn(
                      "text-[10px] font-bold uppercase px-2.5 py-1 rounded-full",
                      user.role === "admin"
                        ? "bg-red-500/10 text-red-500"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {user.role === "admin" ? (
                      <span className="flex items-center gap-1">
                        <ShieldCheckIcon className="h-3 w-3 inline" />
                        Admin
                      </span>
                    ) : "User"}
                  </span>
                </div>

                {/* Transactions */}
                <p className="col-span-2 text-xs font-mono hidden sm:block">
                  {user.totalTransactions}
                </p>

                {/* Last seen */}
                <p className="col-span-2 text-xs text-muted-foreground hidden md:block">
                  {formatDistanceToNow(new Date(user.lastSeenAt), { addSuffix: true })}
                </p>

                {/* Toggle role */}
                <div className="col-span-1">
                  <button
                    disabled={updatingId === user._id}
                    onClick={() => handleRoleToggle(user._id, user.role)}
                    className={cn(
                      "text-[10px] font-semibold px-2 py-1 rounded-lg border transition-all disabled:opacity-40",
                      user.role === "admin"
                        ? "border-red-500/30 text-red-500 hover:bg-red-500/10"
                        : "border-border text-muted-foreground hover:text-foreground hover:bg-muted",
                    )}
                  >
                    {updatingId === user._id ? "..." : user.role === "admin" ? "Demote" : "Promote"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{filtered?.length ?? 0} users total</p>
    </div>
  );
}
