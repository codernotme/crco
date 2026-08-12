"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useConvexAuth } from "@/hooks/useConvexAuth";
import { ClipboardDocumentListIcon } from "@heroicons/react/24/outline";
import { formatDistanceToNow } from "date-fns";

export function AuditLog() {
  const { walletAddress } = useConvexAuth();

  const logs = useQuery(
    api.stats.getAdminLogs,
    walletAddress ? { adminWallet: walletAddress, limit: 100 } : "skip",
  );

  const isLoading = logs === undefined;

  return (
    <div className="rounded-2xl border border-border/60 bg-card overflow-hidden shadow-sm">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border/60 bg-muted/30">
        <ClipboardDocumentListIcon className="h-4 w-4 text-muted-foreground" />
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Admin Audit Log
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-px">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-14 bg-muted/30 animate-pulse" />
          ))}
        </div>
      ) : !logs || logs.length === 0 ? (
        <div className="py-12 text-center">
          <ClipboardDocumentListIcon className="h-10 w-10 text-muted-foreground/30 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No admin actions recorded yet</p>
        </div>
      ) : (
        <div>
          {logs.map((log, i) => (
            <div
              key={log._id}
              className={`px-4 py-3 border-b border-border/30 last:border-0 ${i % 2 === 0 ? "" : "bg-muted/10"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold font-mono">
                    <span className="text-orange-500">{log.action}</span>
                    {log.targetId && (
                      <span className="text-muted-foreground"> › {String(log.targetId).slice(0, 16)}…</span>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {log.adminWallet.slice(0, 8)}…{log.adminWallet.slice(-6)}
                    {log.details && ` — ${log.details}`}
                  </p>
                </div>
                <p className="text-[10px] text-muted-foreground shrink-0">
                  {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
