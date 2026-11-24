"use client";

import { useActionState } from "react";
import { submitEnquiry } from "@/lib/api/actions";
import { idleFormState } from "@/lib/api/form-state";
import { Button } from "@/components/ui/Button";
import styles from "./fields.module.css";

const topics = [
  { value: "experience", label: "Experiences" },
  { value: "business", label: "Local business" },
  { value: "practitioner", label: "Practitioners" },
  { value: "other", label: "Other" },
] as const;

export function ContactForm() {
  const [state, action, pending] = useActionState(submitEnquiry, idleFormState);

  if (state.status === "success") {
    return (
      <p className={styles.success} role="status">
        {state.message}
      </p>
    );
  }

  return (
    <form className={styles.form} action={action}>
      <div className={styles.field}>
        <label htmlFor="enquiry-name">Name</label>
        <input id="enquiry-name" name="name" required maxLength={120} autoComplete="name" />
      </div>
      <div className={styles.field}>
        <label htmlFor="enquiry-email">Email</label>
        <input
          id="enquiry-email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="enquiry-phone">Phone (optional)</label>
        <input id="enquiry-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" />
      </div>
      <div className={styles.field}>
        <label htmlFor="enquiry-topic">Topic</label>
        <select id="enquiry-topic" name="topic" required defaultValue="">
          <option value="" disabled>
            Choose a topic
          </option>
          {topics.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="enquiry-body">Message</label>
        <textarea id="enquiry-body" name="body" required minLength={10} maxLength={4000} />
      </div>
      {state.status === "error" ? (
        <p className={styles.error} role="alert">
          {state.message}
        </p>
      ) : null}
      <div className={styles.actions}>
        <Button type="submit" disabled={pending}>
          {pending ? "Sending" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
