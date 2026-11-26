import { Field, SelectField, TextAreaField } from "@/components/forms/ActionForm";
import formStyles from "@/components/ui/Form.module.css";
import { AdminActionForm } from "@/components/admin/AdminForm";
import type { AdminFormState } from "@/lib/admin/actions";
import { isoToDublinLocalInput } from "@/lib/admin/datetime";
import type { EventRead, VenueRead } from "@/lib/api/types";
import styles from "./EventEditor.module.css";

const KIND_OPTIONS = [
  { value: "free_rsvp", label: "Free RSVP" },
  { value: "paid_ticket", label: "Paid ticket" },
  { value: "members_offer", label: "Members offer" },
];

export function EventForm({
  action,
  submit,
  event,
  venues,
}: {
  action: (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;
  submit: string;
  event?: EventRead;
  venues: VenueRead[];
}) {
  const venueOptions = [
    { value: "", label: "No venue" },
    ...venues.map((venue) => ({
      value: venue.id,
      label: `${venue.name} (${venue.locality})`,
    })),
  ];

  return (
    <AdminActionForm action={action} submit={submit} className={styles.wideForm}>
      {event ? <input type="hidden" name="event_id" value={event.id} /> : null}
      <div className={styles.grid2}>
        <Field
          label="Title"
          name="title"
          required
          defaultValue={event?.title}
        />
        <Field
          label="Slug (optional)"
          name="slug"
          defaultValue={event?.slug}
          placeholder="auto-generated if blank"
        />
      </div>
      <Field
        label="Summary"
        name="summary"
        required
        defaultValue={event?.summary}
      />
      <TextAreaField
        label="Description"
        name="description"
        required
        defaultValue={event?.description}
      />
      <div className={styles.grid2}>
        <Field
          label="Starts (Europe/Dublin)"
          name="starts_at"
          type="datetime-local"
          required
          defaultValue={isoToDublinLocalInput(event?.starts_at)}
        />
        <Field
          label="Ends (Europe/Dublin)"
          name="ends_at"
          type="datetime-local"
          defaultValue={isoToDublinLocalInput(event?.ends_at)}
        />
      </div>
      <div className={styles.grid2}>
        <SelectField
          label="Kind"
          name="kind"
          required
          options={KIND_OPTIONS}
          defaultValue={event?.kind ?? "free_rsvp"}
        />
        <Field
          label="Capacity"
          name="capacity"
          type="number"
          defaultValue={event?.capacity?.toString() ?? ""}
        />
      </div>
      <SelectField
        label="Venue"
        name="venue_id"
        options={venueOptions}
        defaultValue={event?.venue_id ?? ""}
      />
      <label className={formStyles.field}>
        <span className={formStyles.label}>Membership offer</span>
        <input
          type="checkbox"
          name="membership_offer"
          defaultChecked={Boolean(event?.membership_offer)}
        />
      </label>
    </AdminActionForm>
  );
}
