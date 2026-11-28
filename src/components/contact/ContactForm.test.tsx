import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/actions", () => ({
  submitEnquiry: vi.fn(),
}));

import { submitEnquiry } from "@/lib/api/actions";
import { ContactForm } from "./ContactForm";

describe("ContactForm", () => {
  it("renders enquiry fields and shows success", async () => {
    vi.mocked(submitEnquiry).mockResolvedValue({
      status: "success",
      message: "Thanks for submitting.",
    });
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Ada");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.selectOptions(screen.getByLabelText("Topic"), "experience");
    await user.type(screen.getByLabelText("Message"), "Hello there");
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Thanks for submitting.",
    );
  });
});
