import type { Metadata } from "next";
import { UserManagement } from "@/components/admin/UserManagement";

export const metadata: Metadata = { title: "Admin — Users" };

export default function AdminUsersPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">User Management</h1>
        <p className="text-sm text-muted-foreground mt-1">
          View and manage all registered bridge users and their roles
        </p>
      </div>
      <UserManagement />
    </div>
  );
}
