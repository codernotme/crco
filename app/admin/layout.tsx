import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminGate } from "@/components/shared/AdminGate";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGate>
      <AdminSidebar>{children}</AdminSidebar>
    </AdminGate>
  );
}
