import { redirect } from "next/navigation";
import { Field } from "@/components/forms/ActionForm";
import { AdminActionForm } from "@/components/admin/AdminForm";
import { AdminLoginShell } from "@/components/admin/AdminShell";
import shellStyles from "@/components/admin/AdminShell.module.css";
import { loginAdmin } from "@/lib/admin/actions";
import { getAdminUser } from "@/lib/admin/session";
import { getApiUrl } from "@/lib/api/client";

export const instant = false;

export default async function AdminLoginPage() {
  const user = await getAdminUser();
  if (user) redirect("/admin/events");

  const apiConfigured = Boolean(getApiUrl());

  return (
    <AdminLoginShell>
      <div className={shellStyles.loginCard}>
        <div>
          <p className={shellStyles.brandLabel}>Operator sign-in</p>
          <h1>Admin</h1>
          <p>Sign in with an operator or admin account to publish events.</p>
        </div>
        {!apiConfigured ? (
          <p role="alert">
            Set <code>API_URL</code> to the Greystones API origin before signing in.
          </p>
        ) : null}
        <AdminActionForm action={loginAdmin} submit="Sign in">
          <Field label="Email" name="email" type="email" required autoComplete="username" />
          <Field
            label="Password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
        </AdminActionForm>
      </div>
    </AdminLoginShell>
  );
}
