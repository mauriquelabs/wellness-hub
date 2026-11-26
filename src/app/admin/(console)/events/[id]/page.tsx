import { notFound } from "next/navigation";
import { EventForm } from "@/components/admin/EventForm";
import { EventStatus } from "@/components/admin/EventStatus";
import { EventStatusActions } from "@/components/admin/EventStatusActions";
import { TicketPanel } from "@/components/admin/TicketPanel";
import { VenueQuickCreate } from "@/components/admin/VenueQuickCreate";
import styles from "@/components/admin/EventEditor.module.css";
import { updateEventAction } from "@/lib/admin/actions";
import {
  getAdminEvent,
  listAdminRegistrations,
  listAdminVenues,
} from "@/lib/api/admin";
import { formatEventDateTime } from "@/lib/format";

export default async function AdminEventDetailPage({
  params,
}: PageProps<"/admin/events/[id]">) {
  const { id } = await params;
  const [event, venuesPage, registrations] = await Promise.all([
    getAdminEvent(id),
    listAdminVenues({ limit: 50 }),
    listAdminRegistrations(id),
  ]);

  if (!event) notFound();

  const venues = venuesPage?.data ?? [];

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1>{event.title}</h1>
          <p className={styles.lede}>
            {formatEventDateTime(event.starts_at)} · <EventStatus status={event.status} />
          </p>
        </div>
        <EventStatusActions eventId={event.id} status={event.status} />
      </div>

      <section className={styles.panel}>
        <h2>Details</h2>
        <EventForm
          action={updateEventAction}
          submit="Save changes"
          event={event}
          venues={venues}
        />
      </section>

      {event.kind === "paid_ticket" || (event.ticket_types?.length ?? 0) > 0 ? (
        <TicketPanel eventId={event.id} tickets={event.ticket_types ?? []} />
      ) : null}

      <section className={styles.panel}>
        <h2>Registrations</h2>
        {!registrations ? (
          <p className={styles.empty}>Could not load registrations.</p>
        ) : registrations.length === 0 ? (
          <p className={styles.empty}>No registrations yet.</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((registration) => (
                <tr key={registration.id}>
                  <td>{registration.name}</td>
                  <td>{registration.email}</td>
                  <td>{registration.status}</td>
                  <td>{formatEventDateTime(registration.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <VenueQuickCreate />
    </div>
  );
}
