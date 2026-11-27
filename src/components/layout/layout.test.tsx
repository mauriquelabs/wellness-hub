import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { CatalogueEmpty, CatalogueMore, CataloguePage } from "@/components/catalogue/CataloguePage";
import { FilterBar } from "@/components/catalogue/FilterBar";
import { CoverImage } from "@/components/ui/CoverImage";
import { PageShell } from "./PageShell";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { SiteNav, SiteNavFallback } from "./SiteNav";

const nav = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
];

describe("layout and shared components", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders header, footer, brand, and nav toggle", async () => {
    const user = userEvent.setup();

    render(
      <SiteHeader
        brand="Greystones & Beyond"
        lotusSrc="/lotus.svg"
        wordmarkSrc="/wordmark.svg"
        lifestyleSrc="/lifestyle.svg"
        items={nav}
      />,
    );
    expect(screen.getByAltText("Greystones & Beyond")).toBeInTheDocument();

    render(
      <SiteFooter
        brand="Greystones & Beyond"
        tagline="Tagline"
        locale="Greystones"
        email="hello@example.com"
        phone="+353 1 234 5678"
        items={nav}
      />,
    );
    expect(screen.getByText("Tagline")).toBeInTheDocument();

    render(
      <BrandLockup
        name="Brand"
        lotusSrc="/lotus.svg"
        wordmarkSrc="/wordmark.svg"
        lifestyleSrc="/lifestyle.svg"
      />,
    );

    const toggles = screen.getAllByRole("button", { name: "Open menu" });
    await user.click(toggles[0]);
    expect(screen.getAllByRole("button", { name: "Close menu" }).length).toBeGreaterThan(0);
  });

  it("renders catalogue chrome and cover image", () => {
    render(
      <PageShell>
        <CataloguePage title="Events" lede="Upcoming">
          <CatalogueEmpty>Nothing here</CatalogueEmpty>
          <CatalogueMore href="/events?cursor=1" />
          <FilterBar
            path="/events"
            param="kind"
            current="practitioner"
            items={[
              { label: "All" },
              { value: "practitioner", label: "Practitioners" },
            ]}
          />
        </CataloguePage>
      </PageShell>,
    );
    expect(screen.getByRole("heading", { name: "Events" })).toBeInTheDocument();
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "More" })).toHaveAttribute(
      "href",
      "/events?cursor=1",
    );

    render(<CoverImage src="/cover.jpg" alt="Cover" />);
    expect(screen.getByAltText("Cover")).toHaveAttribute("src", "/cover.jpg");

    cleanup();
    render(<SiteNavFallback items={nav} />);
    expect(screen.getByText("Events").closest("a")).toHaveAttribute(
      "href",
      "/events",
    );
    cleanup();
    render(<SiteNav items={nav} />);
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
  });
});
