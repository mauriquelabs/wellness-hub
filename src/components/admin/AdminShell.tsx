import { logoutAdmin } from "@/lib/admin/actions";
import type { UserRead } from "@/lib/api/types";
import { Button } from "@/components/ui/Button";
import { AdminNav } from "@/components/admin/AdminNav";
import styles from "./AdminShell.module.css";

export function AdminShell({
  user,
  children,
}: {
  user: UserRead;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandLabel}>Operator</span>
          <span className={styles.brandTitle}>Greystones & Beyond</span>
        </div>
        <AdminNav />
        <div className={styles.user}>
          <span>{user.email}</span>
          <form action={logoutAdmin}>
            <Button type="submit" variant="ghost">
              Sign out
            </Button>
          </form>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}

export function AdminLoginShell({ children }: { children: React.ReactNode }) {
  return <div className={styles.loginShell}>{children}</div>;
}
