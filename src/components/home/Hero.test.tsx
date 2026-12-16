import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders brand headline lines and CTAs", () => {
    render(
      <Hero
        lines={["Greystones", "& Beyond"]}
        lede="Issue 4 is out."
        imageSrc="/home/pillar-magazine.jpg"
        imageAlt="Magazine"
        photoCredit="Photo credit"
        primaryCta="Read Issue 4"
        primaryHref="/magazine"
        secondaryCta="Past editions"
        secondaryHref="/magazine#archive"
      />,
    );

    expect(screen.getByRole("heading")).toHaveTextContent("Greystones& Beyond");
    expect(screen.getByText("Issue 4 is out.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Read Issue 4" })).toHaveAttribute(
      "href",
      "/magazine",
    );
    expect(screen.getByRole("link", { name: "Past editions" })).toHaveAttribute(
      "href",
      "/magazine#archive",
    );
  });

  it("supports an external secondary CTA", () => {
    render(
      <Hero
        lines={["Greystones"]}
        lede="By the sea."
        imageSrc="/home/hero.jpg"
        imageAlt="Coastline"
        photoCredit="Photo credit"
        primaryCta="Read"
        primaryHref="/magazine"
        secondaryCta="Get the app"
        secondaryHref="https://example.com/app"
        secondaryExternal
      />,
    );

    expect(screen.getByRole("link", { name: "Get the app" })).toHaveAttribute(
      "target",
      "_blank",
    );
  });
});
