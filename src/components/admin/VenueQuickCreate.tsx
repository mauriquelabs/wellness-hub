import { Field } from "@/components/forms/ActionForm";
import { AdminActionForm } from "@/components/admin/AdminForm";
import { createVenueAction } from "@/lib/admin/actions";
import styles from "./EventEditor.module.css";

export function VenueQuickCreate() {
  return (
    <section className={styles.panel}>
      <h2>Add a venue</h2>
      <p className={styles.muted}>Venues can be attached when creating or editing an event.</p>
      <AdminActionForm action={createVenueAction} submit="Create venue">
        <div className={styles.grid2}>
          <Field label="Name" name="name" required />
          <Field label="Locality" name="locality" required placeholder="Greystones" />
        </div>
        <Field label="Address" name="address" />
      </AdminActionForm>
    </section>
  );
}
