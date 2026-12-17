import { describe, expect, it } from "vitest";
import { site } from "./site";
import { home } from "./home";

describe("soft-launch navigation", () => {
  it("hides bookings and commerce routes from primary nav", () => {
    const hrefs = site.nav.map((item) => item.href);
    expect(hrefs).not.toContain("/book");
    expect(hrefs).not.toContain("/shop");
    expect(hrefs).not.toContain("/gift-card");
    expect(hrefs).toEqual([
      "/",
      "/events",
      "/pass",
      "/magazine",
      "/directory",
      "/contact",
    ]);
  });

  it("points the home primary CTA at events", () => {
    expect(home.bookHref).toBe("/events");
  });
});
