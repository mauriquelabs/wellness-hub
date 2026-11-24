"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { subscribeNewsletter, type FormState } from "@/lib/api/actions";
import formStyles from "@/components/ui/Form.module.css";
import styles from "./NewsletterForm.module.css";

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
  const [state, action, pending] = useActionState(subscribeNewsletter, {
    status: "idle",
  } satisfies FormState);

  return (
    <form className={styles.form} action={action}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.body}>{body}</p>
      {state.status === "success" ? (
        <p className={styles.success} role="status">
          {success}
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
            <p className={formStyles.error} role="alert">
              {state.message}
            </p>
          ) : null}
        </>
      )}
    </form>
  );
}
