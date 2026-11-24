"use client";

import { useActionState } from "react";
import { subscribeNewsletter } from "@/lib/api/actions";
import { idleFormState } from "@/lib/api/form-state";
import { Button } from "@/components/ui/Button";
import styles from "./NewsletterForm.module.css";
import fieldStyles from "@/components/forms/fields.module.css";

export function NewsletterForm({
  title,
  body,
  submit,
  success,
}: {
  title: string;
  body: string;
  submit: string;
  success: string;
}) {
  const [state, action, pending] = useActionState(
    subscribeNewsletter,
    idleFormState,
  );
  const done = state.status === "success";

  return (
    <form className={styles.form} action={action}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.body}>{body}</p>
      <input type="hidden" name="source" value="homepage_form" />
      {done ? (
        <p className={styles.success} role="status">
          {state.message || success}
        </p>
      ) : (
        <>
          <div className={styles.row}>
            <label className="sr-only" htmlFor="newsletter-email">
              Email
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Email"
            />
            <Button type="submit" disabled={pending}>
              {pending ? "Sending" : submit}
            </Button>
          </div>
          {state.status === "error" ? (
            <p className={fieldStyles.error} role="alert">
              {state.message}
            </p>
          ) : null}
        </>
      )}
    </form>
  );
}
