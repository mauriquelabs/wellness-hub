"use client";

import { ActionForm, Field, IdempotencyKeyField, SelectField } from "@/components/forms/ActionForm";
import { createRegistration } from "@/lib/api/actions";
import type { EventKind, TicketTypeRead } from "@/lib/api/types";
import { formatEuroFromCents } from "@/lib/format";

export function RegistrationForm({
  eventId,
  kind,
  ticketTypes,
}: {
  eventId: string;
  kind: EventKind;
  ticketTypes: TicketTypeRead[];
}) {
  const paid = kind === "paid_ticket";
  const submit = paid ? "Reserve ticket" : "RSVP";

  if (paid && ticketTypes.length === 0) {
    return <p>Tickets are not available for this event yet.</p>;
  }

  return (
    <ActionForm action={createRegistration} submit={submit}>
      <input type="hidden" name="event_id" value={eventId} />
      <input type="hidden" name="kind" value={kind} />
      <IdempotencyKeyField />
      {paid && ticketTypes.length === 1 ? (
        <input type="hidden" name="ticket_type_id" value={ticketTypes[0].id} />
      ) : null}
      {paid && ticketTypes.length > 1 ? (
        <SelectField
          label="Ticket"
          name="ticket_type_id"
          required
          options={ticketTypes.map((ticket) => ({
            value: ticket.id,
            label: `${ticket.name} — ${formatEuroFromCents(ticket.price_cents)}`,
          }))}
        />
      ) : null}
      <Field label="Name" name="name" required autoComplete="name" maxLength={120} />
      <Field
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
      />
    </ActionForm>
  );
}
