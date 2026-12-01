import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders brand, headline lines, and CTAs", () => {
    render(
      <Hero
        brand="Greystones & Beyond"
        lines={["People", "Places"]}
        lede="By the sea."
        imageSrc="/home/hero.jpg"
        imageAlt="Coastline"
        photoCredit="Photo credit"
        appCta="Get the app"
        appHref="https://example.com/app"
        bookCta="See what's coming up"
        bookHref="/events"
      />,
    );

    expect(screen.getByText("Greystones & Beyond")).toBeInTheDocument();
    expect(screen.getByRole("heading")).toHaveTextContent("PeoplePlaces");
    expect(screen.getByText("By the sea.")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "See what's coming up" }),
    ).toHaveAttribute("href", "/events");
    expect(screen.getByRole("link", { name: "Get the app" })).toHaveAttribute(
      "target",
      "_blank",
    );
  });
});
