import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { paidTickets } from "@/test/fixtures";

vi.mock("@/lib/api/actions", () => ({
  createRegistration: vi.fn(),
}));

import { createRegistration } from "@/lib/api/actions";
import { RegistrationForm } from "./RegistrationForm";

describe("RegistrationForm", () => {
  it("renders RSVP form", async () => {
    vi.mocked(createRegistration).mockResolvedValue({
      status: "success",
      message: "You're registered. We'll be in touch with the details.",
    });
    const user = userEvent.setup();
    const { container } = render(
      <RegistrationForm eventId="evt-1" kind="free_rsvp" ticketTypes={[]} />,
    );

    expect(container.querySelector('input[name="idempotency_key"]')).toBeTruthy();
    await user.type(screen.getByLabelText("Name"), "Ada");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.click(screen.getByRole("button", { name: "RSVP" }));
    expect(await screen.findByRole("status")).toHaveTextContent(/registered/i);
  });

  it("handles paid tickets and empty ticket list", async () => {
    render(
      <RegistrationForm eventId="evt-paid" kind="paid_ticket" ticketTypes={[]} />,
    );
    expect(screen.getByText(/not available/i)).toBeInTheDocument();

    vi.mocked(createRegistration).mockResolvedValue({
      status: "error",
      message: "Choose a ticket type.",
    });
    const user = userEvent.setup();
    render(
      <RegistrationForm
        eventId="evt-paid"
        kind="paid_ticket"
        ticketTypes={paidTickets}
      />,
    );
    expect(screen.getByLabelText("Ticket")).toBeInTheDocument();
    await user.type(screen.getByLabelText("Name"), "Ada");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.selectOptions(screen.getByLabelText("Ticket"), "tt-1");
    await user.click(screen.getByRole("button", { name: "Reserve ticket" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/ticket/i);
  });

  it("hides select for a single paid ticket", () => {
    render(
      <RegistrationForm
        eventId="evt-paid"
        kind="paid_ticket"
        ticketTypes={[paidTickets[0]]}
      />,
    );
    expect(screen.queryByLabelText("Ticket")).not.toBeInTheDocument();
    expect(
      document.querySelector('input[name="ticket_type_id"]'),
    ).toHaveValue("tt-1");
  });
});
