import { AdminPermissionGuard } from "@/layout/admin/admin-permission-guard";
import { AdminContentPage } from "@/view/admin-dashboard/content";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Content — Sehela Admin",
  description: "Website Content - Sehela Admin Panel",
};

export default function Page() {
  return (
    <AdminPermissionGuard permission="settings:view">
      <AdminContentPage />
    </AdminPermissionGuard>
  );
}
