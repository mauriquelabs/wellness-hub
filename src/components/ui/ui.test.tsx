import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./Button";
import { CoverImage } from "./CoverImage";
import { EventCard } from "./EventCard";
import { LogoRow } from "./LogoRow";
import { Section } from "./Section";
import { StubPage } from "./StubPage";

describe("ui components", () => {
  it("renders button variants", () => {
    const { rerender } = render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();

    rerender(
      <Button href="/book" variant="ghost">
        Book
      </Button>,
    );
    expect(screen.getByRole("link", { name: "Book" })).toHaveAttribute("href", "/book");

    rerender(
      <Button href="https://example.com" external variant="light">
        App
      </Button>,
    );
    expect(screen.getByRole("link", { name: "App" })).toHaveAttribute("target", "_blank");
  });

  it("renders cards, logos, section, stub, and cover", () => {
    render(
      <EventCard
        title="Pilates"
        date="Sat"
        place="Hub"
        action="RSVP"
        href="/events/pilates"
        badge="Membership Offer"
      />,
    );
    expect(screen.getByText("Membership Offer")).toBeInTheDocument();

    render(
      <LogoRow
        items={[
          { name: "Partner", src: "https://cdn.example.com/logo.svg", href: "https://example.com", remote: true },
          { name: "Local", src: "/logo2.svg" },
        ]}
      />,
    );
    expect(screen.getByAltText("Partner")).toBeInTheDocument();
    expect(screen.getByAltText("Local")).toBeInTheDocument();

    render(
      <Section id="join" tone="olive">
        <p>Inside</p>
      </Section>,
    );
    expect(screen.getByText("Inside")).toBeInTheDocument();

    render(<StubPage title="Events" lede="Coming soon" label="Hold tight" />);
    expect(screen.getByText("Hold tight")).toBeInTheDocument();

    render(<CoverImage src="/x.jpg" alt="X" className="custom" />);
    expect(screen.getByAltText("X")).toHaveClass("custom");

    render(
      <CoverImage
        src="https://static.wixstatic.com/media/11062b_photo~mv2.jpg"
        alt="Market"
        sizes="35rem"
        priority
      />,
    );
    const market = screen.getByAltText("Market");
    expect(market).toHaveAttribute("src", expect.stringContaining("/v1/fit/w_960,h_960"));
    expect(market).toHaveAttribute("srcset", expect.stringContaining(" 640w"));
    expect(market).toHaveAttribute("sizes", "35rem");
    expect(market).toHaveAttribute("fetchpriority", "high");
  });
});
