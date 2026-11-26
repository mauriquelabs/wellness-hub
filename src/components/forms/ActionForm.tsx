"use client";

import { useActionState, useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { FormState } from "@/lib/api/actions";
import formStyles from "@/components/ui/Form.module.css";

export function ActionForm({
  action,
  submit,
  success,
  children,
  className,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  submit: string;
  success?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, {
    status: "idle",
  } satisfies FormState);

  if (state.status === "success") {
    return (
      <p className={formStyles.success} role="status">
        {success ?? state.message}
      </p>
    );
  }

  return (
    <form className={className ?? formStyles.form} action={formAction}>
      {children}
      {state.status === "error" ? (
        <p className={formStyles.error} role="alert">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Sending" : submit}
      </Button>
    </form>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  placeholder,
  maxLength,
  minLength,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  defaultValue?: string;
}) {
  const id = useId();
  return (
    <div className={formStyles.field}>
      <label className={formStyles.label} htmlFor={id}>
        {label}
      </label>
      <input
        className={formStyles.input}
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        minLength={minLength}
        defaultValue={defaultValue}
      />
    </div>
  );
}

export function TextAreaField({
  label,
  name,
  required,
  minLength,
  maxLength,
  defaultValue,
}: {
  label: string;
  name: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  defaultValue?: string;
}) {
  const id = useId();
  return (
    <div className={formStyles.field}>
      <label className={formStyles.label} htmlFor={id}>
        {label}
      </label>
      <textarea
        className={formStyles.textarea}
        id={id}
        name={name}
        required={required}
        minLength={minLength}
        maxLength={maxLength}
        defaultValue={defaultValue}
      />
    </div>
  );
}

export function SelectField({
  label,
  name,
  required,
  options,
  defaultValue,
}: {
  label: string;
  name: string;
  required?: boolean;
  options: { value: string; label: string }[];
  defaultValue?: string;
}) {
  const id = useId();
  return (
    <div className={formStyles.field}>
      <label className={formStyles.label} htmlFor={id}>
        {label}
      </label>
      <select
        className={formStyles.select}
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function IdempotencyKeyField() {
  const [key] = useState(() => crypto.randomUUID());
  return <input type="hidden" name="idempotency_key" value={key} />;
}
