import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ActionForm, Field, IdempotencyKeyField, SelectField, TextAreaField } from "./ActionForm";

describe("ActionForm", () => {
  it("shows success and error states", async () => {
    const action = vi
      .fn()
      .mockResolvedValueOnce({ status: "error", message: "Nope" })
      .mockResolvedValueOnce({ status: "success", message: "Saved" });

    const user = userEvent.setup();
    const { rerender } = render(
      <ActionForm action={action} submit="Send">
        <Field label="Name" name="name" required />
      </ActionForm>,
    );

    await user.type(screen.getByLabelText("Name"), "Ada");
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Nope");

    rerender(
      <ActionForm action={action} submit="Send" success="All good">
        <Field label="Name" name="name" required />
        <TextAreaField label="Message" name="body" />
        <SelectField
          label="Topic"
          name="topic"
          options={[{ value: "other", label: "Other" }]}
        />
        <IdempotencyKeyField />
      </ActionForm>,
    );

    await user.type(screen.getByLabelText("Name"), "Ada");
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByRole("status")).toHaveTextContent("All good");
  });
});
