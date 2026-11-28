"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import type { AdminFormState } from "@/lib/admin/actions";
import formStyles from "@/components/ui/Form.module.css";

export function AdminActionForm({
  action,
  submit,
  children,
  className,
  secondaryAction,
}: {
  action: (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;
  submit: string;
  children: React.ReactNode;
  className?: string;
  secondaryAction?: React.ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, {
    status: "idle",
  } satisfies AdminFormState);

  return (
    <form className={className ?? formStyles.form} action={formAction}>
      {children}
      {state.status === "error" ? (
        <p className={formStyles.error} role="alert">
          {state.message}
        </p>
      ) : null}
      {state.status === "success" ? (
        <p className={formStyles.success} role="status">
          {state.message}
        </p>
      ) : null}
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving" : submit}
        </Button>
        {secondaryAction}
      </div>
    </form>
  );
}
