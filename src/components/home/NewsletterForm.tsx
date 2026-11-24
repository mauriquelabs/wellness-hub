"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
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
  const [done, setDone] = useState(false);

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        setDone(true);
      }}
    >
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.body}>{body}</p>
      {done ? (
        <p className={styles.success} role="status">
          {success}
        </p>
      ) : (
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
          <Button type="submit">{submit}</Button>
        </div>
      )}
    </form>
  );
}
