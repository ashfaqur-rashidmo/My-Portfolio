import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Studio",
  description: "Frontend-only content management demonstration.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
