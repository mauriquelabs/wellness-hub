import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { EventStatus } from "@/components/admin/EventStatus";
import styles from "@/components/admin/EventEditor.module.css";
import { listAdminEvents } from "@/lib/api/admin";
import { formatEventDateTime } from "@/lib/format";
import { getApiUrl } from "@/lib/api/client";

export default async function AdminEventsPage({
  searchParams,
}: PageProps<"/admin/events">) {
  const params = await searchParams;
  const cursor = typeof params.cursor === "string" ? params.cursor : undefined;
  const page = await listAdminEvents({ cursor, limit: 20 });
  const apiConfigured = Boolean(getApiUrl());

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1>Events</h1>
          <p className={styles.lede}>
            Create drafts, attach venues or tickets, then publish to the public site.
          </p>
        </div>
        <div className={styles.toolbar}>
          <Button href="/admin/events/new">New event</Button>
        </div>
      </div>

      {!apiConfigured ? (
        <p className={styles.empty} role="alert">
          Set <code>API_URL</code> to load events from the API.
        </p>
      ) : !page ? (
        <p className={styles.empty} role="alert">
          Could not load events. Check your session and the API.
        </p>
      ) : page.data.length === 0 ? (
        <p className={styles.empty}>No events yet. Create the first draft.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Starts</th>
              <th>Kind</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {page.data.map((event) => (
              <tr key={event.id}>
                <td>
                  <Link href={`/admin/events/${event.id}`}>{event.title}</Link>
                </td>
                <td>{formatEventDateTime(event.starts_at)}</td>
                <td>{event.kind}</td>
                <td>
                  <EventStatus status={event.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {page?.meta.has_more && page.meta.next_cursor ? (
        <Button href={`/admin/events?cursor=${encodeURIComponent(page.meta.next_cursor)}`} variant="ghost">
          Next page
        </Button>
      ) : null}
    </div>
  );
}
