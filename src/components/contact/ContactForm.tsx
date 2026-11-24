"use client";

import {
  ActionForm,
  Field,
  SelectField,
  TextAreaField,
} from "@/components/forms/ActionForm";
import { submitEnquiry } from "@/lib/api/actions";

const topics = [
  { value: "experience", label: "Experiences" },
  { value: "business", label: "Local business" },
  { value: "practitioner", label: "Practitioners" },
  { value: "other", label: "Other" },
];

export function ContactForm() {
  return (
    <ActionForm action={submitEnquiry} submit="Send">
      <Field label="Name" name="name" required autoComplete="name" maxLength={120} />
      <Field
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
      />
      <Field
        label="Phone (optional)"
        name="phone"
        type="tel"
        autoComplete="tel"
        maxLength={40}
      />
      <SelectField label="Topic" name="topic" required options={topics} />
      <TextAreaField label="Message" name="body" required minLength={10} maxLength={4000} />
    </ActionForm>
  );
}
