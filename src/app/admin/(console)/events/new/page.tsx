import { EventForm } from "@/components/admin/EventForm";
import { VenueQuickCreate } from "@/components/admin/VenueQuickCreate";
import styles from "@/components/admin/EventEditor.module.css";
import { createEventAction } from "@/lib/admin/actions";
import { listAdminVenues } from "@/lib/api/admin";

export default async function NewAdminEventPage() {
  const venuesPage = await listAdminVenues({ limit: 50 });
  const venues = venuesPage?.data ?? [];

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1>New event</h1>
          <p className={styles.lede}>
            Events start as drafts. Publish from the event page when ready.
          </p>
        </div>
      </div>
      <section className={styles.panel}>
        <h2>Details</h2>
        <EventForm action={createEventAction} submit="Create draft" venues={venues} />
      </section>
      <VenueQuickCreate />
    </div>
  );
}
