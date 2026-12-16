import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { MagazineIssue } from "@/content/magazine";
import { FlipbookEmbed } from "./FlipbookEmbed";

const baseIssue: MagazineIssue = {
  slug: "issue-4",
  number: 4,
  title: "Issue 4",
  season: "Latest edition",
  lede: "Latest",
  embedSrc: null,
  externalUrl: null,
  current: true,
};

describe("FlipbookEmbed", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows a pending state when embedSrc is missing", () => {
    render(<FlipbookEmbed issue={baseIssue} />);
    expect(screen.getByText(/Flipbook coming soon/i)).toBeInTheDocument();
    expect(screen.queryByTitle(/Issue 4/i)).not.toBeInTheDocument();
  });

  it("renders the Flipsnack iframe when embedSrc is set", () => {
    render(
      <FlipbookEmbed
        issue={{
          ...baseIssue,
          embedSrc: "https://example.com/embed?hash=demo",
          externalUrl: "https://www.flipsnack.com/demo",
        }}
      />,
    );

    const frame = screen.getByTitle(/Issue 4/i);
    expect(frame).toHaveAttribute("src", "https://example.com/embed?hash=demo");
    expect(screen.getByRole("link", { name: /Open on Flipsnack/i })).toHaveAttribute(
      "href",
      "https://www.flipsnack.com/demo",
    );
  });
});
