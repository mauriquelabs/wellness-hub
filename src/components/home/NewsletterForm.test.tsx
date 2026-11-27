import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

const subscribeNewsletter = vi.fn();

vi.mock("@/lib/api/actions", () => ({
  subscribeNewsletter: (...args: unknown[]) => subscribeNewsletter(...args),
}));

import { NewsletterForm } from "./NewsletterForm";

describe("NewsletterForm", () => {
  it("shows error and success states", async () => {
    subscribeNewsletter.mockResolvedValueOnce({
      status: "error",
      message: "Unable to subscribe",
    });
    const user = userEvent.setup();
    render(
      <NewsletterForm
        title="Join"
        body="News"
        submit="Subscribe"
        success="Thanks"
      />,
    );

    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Unable to subscribe",
    );
  });

  it("shows prop success message", async () => {
    subscribeNewsletter.mockResolvedValue({
      status: "success",
      message: "Thanks for submitting.",
    });
    const user = userEvent.setup();
    render(
      <NewsletterForm
        title="Join"
        body="News"
        submit="Subscribe"
        success="Thanks"
      />,
    );
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(await screen.findByRole("status")).toHaveTextContent("Thanks");
  });
});
