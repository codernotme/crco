import type { Metadata } from "next";
import { ProtocolStats } from "@/components/admin/ProtocolStats";

export const metadata: Metadata = { title: "Admin — Protocol Overview" };

export default function AdminPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Protocol Overview
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time bridge analytics and system controls
        </p>
      </div>
      <ProtocolStats />
    </div>
  );
}
