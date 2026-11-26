"use client";

import { useActionState, useState } from "react";
import { submitRegistration } from "@/lib/api/actions";
import { idleFormState } from "@/lib/api/form-state";
import type { EventDetail } from "@/lib/api/types";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import styles from "./fields.module.css";

export function RegistrationForm({ event }: { event: EventDetail }) {
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [state, action, pending] = useActionState(
    submitRegistration,
    idleFormState,
  );
  const paid = event.kind === "paid_ticket";

  if (state.status === "success") {
    return (
      <p className={styles.success} role="status">
        {state.message}
      </p>
    );
  }

  return (
    <form className={styles.form} action={action}>
      <input type="hidden" name="event_id" value={event.id} />
      <input type="hidden" name="event_kind" value={event.kind} />
      <input type="hidden" name="idempotency_key" value={idempotencyKey} />
      <div className={styles.field}>
        <label htmlFor="registration-name">Name</label>
        <input
          id="registration-name"
          name="name"
          required
          maxLength={120}
          autoComplete="name"
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="registration-email">Email</label>
        <input
          id="registration-email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </div>
      {paid ? (
        <div className={styles.field}>
          <label htmlFor="registration-ticket">Ticket</label>
          <select id="registration-ticket" name="ticket_type_id" required defaultValue="">
            <option value="" disabled>
              Choose a ticket
            </option>
            {event.ticket_types.map((ticket) => (
              <option key={ticket.id} value={ticket.id}>
                {ticket.name} — {formatPrice(ticket.price_cents, ticket.currency)}
                {ticket.spots_remaining === null
                  ? ""
                  : ` (${ticket.spots_remaining} left)`}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      {state.status === "error" ? (
        <p className={styles.error} role="alert">
          {state.message}
        </p>
      ) : null}
      <div className={styles.actions}>
        <Button type="submit" disabled={pending}>
          {pending ? "Sending" : paid ? "Reserve ticket" : "RSVP"}
        </Button>
      </div>
    </form>
  );
}
