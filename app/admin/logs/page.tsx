import type { Metadata } from "next";
import { AuditLog } from "@/components/admin/AuditLog";

export const metadata: Metadata = { title: "Admin — Audit Log" };

export default function AdminLogsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Audit Log</h1>
        <p className="text-sm text-muted-foreground mt-1">
          All administrative actions recorded for accountability
        </p>
      </div>
      <AuditLog />
    </div>
  );
}
