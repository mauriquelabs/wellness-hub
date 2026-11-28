import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminUser } from "@/lib/admin/session";

// Admin reads the session cookie and must block on the request.
export const instant = false;

export default async function AdminConsoleLayout({
  children,
}: LayoutProps<"/admin">) {
  const user = await requireAdminUser();
  return <AdminShell user={user}>{children}</AdminShell>;
}
