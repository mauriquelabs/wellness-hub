"use client";

import { useTransition, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  deleteEventAction,
  publishEventAction,
  unpublishEventAction,
  type AdminFormState,
} from "@/lib/admin/actions";
import formStyles from "@/components/ui/Form.module.css";
import styles from "./EventEditor.module.css";

export function EventStatusActions({
  eventId,
  status,
}: {
  eventId: string;
  status: string;
}) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<AdminFormState>({ status: "idle" });

  function run(action: () => Promise<AdminFormState>) {
    startTransition(async () => {
      const result = await action();
      setMessage(result);
    });
  }

  return (
    <div className={styles.inlineActions}>
      {status === "published" ? (
        <Button
          type="button"
          variant="ghost"
          disabled={pending}
          onClick={() => run(() => unpublishEventAction(eventId))}
        >
          Unpublish
        </Button>
      ) : (
        <Button
          type="button"
          disabled={pending}
          onClick={() => run(() => publishEventAction(eventId))}
        >
          Publish
        </Button>
      )}
      <Button
        type="button"
        variant="ghost"
        disabled={pending}
        onClick={() => {
          if (window.confirm("Delete this event permanently?")) {
            run(() => deleteEventAction(eventId));
          }
        }}
      >
        Delete
      </Button>
      {message.status === "error" ? (
        <p className={formStyles.error} role="alert">
          {message.message}
        </p>
      ) : null}
      {message.status === "success" ? (
        <p className={formStyles.success} role="status">
          {message.message}
        </p>
      ) : null}
    </div>
  );
}
