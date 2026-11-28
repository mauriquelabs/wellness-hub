"use client";

import { useTransition, useState } from "react";
import { Field } from "@/components/forms/ActionForm";
import { AdminActionForm } from "@/components/admin/AdminForm";
import { Button } from "@/components/ui/Button";
import {
  createTicketTypeAction,
  deleteTicketTypeAction,
  type AdminFormState,
} from "@/lib/admin/actions";
import { formatEuroFromCents } from "@/lib/format";
import type { TicketTypeRead } from "@/lib/api/types";
import formStyles from "@/components/ui/Form.module.css";
import styles from "./EventEditor.module.css";

export function TicketPanel({
  eventId,
  tickets,
}: {
  eventId: string;
  tickets: TicketTypeRead[];
}) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<AdminFormState>({ status: "idle" });

  return (
    <section className={styles.panel}>
      <h2>Ticket types</h2>
      <p className={styles.muted}>
        Required for paid-ticket events. Prices are entered in euros and stored as cents.
      </p>
      {tickets.length ? (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.name}</td>
                <td>{formatEuroFromCents(ticket.price_cents)}</td>
                <td>{ticket.quantity_total ?? "Unlimited"}</td>
                <td>
                  <Button
                    type="button"
                    variant="ghost"
                    disabled={pending}
                    onClick={() =>
                      startTransition(async () => {
                        setMessage(await deleteTicketTypeAction(eventId, ticket.id));
                      })
                    }
                  >
                    Remove
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className={styles.empty}>No ticket types yet.</p>
      )}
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
      <AdminActionForm action={createTicketTypeAction} submit="Add ticket type">
        <input type="hidden" name="event_id" value={eventId} />
        <div className={styles.grid2}>
          <Field label="Name" name="name" required />
          <Field label="Price (EUR)" name="price_euros" type="number" required />
        </div>
        <Field label="Quantity total" name="quantity_total" type="number" />
      </AdminActionForm>
    </section>
  );
}
