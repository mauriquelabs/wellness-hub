import { describe, expect, it } from "vitest";
import { site } from "./site";
import { home } from "./home";

describe("magazine-first soft-launch navigation", () => {
  it("keeps catalogue and commerce routes out of primary nav", () => {
    const hrefs = site.nav.map((item) => item.href);
    expect(hrefs).not.toContain("/book");
    expect(hrefs).not.toContain("/shop");
    expect(hrefs).not.toContain("/gift-card");
    expect(hrefs).not.toContain("/events");
    expect(hrefs).not.toContain("/directory");
    expect(hrefs).not.toContain("/pass");
    expect(hrefs).toEqual(["/", "/magazine", "/contact"]);
  });

  it("points the home primary CTA at the magazine", () => {
    expect(home.primaryHref).toBe("/magazine");
    expect(home.bookHref).toBe("/magazine");
  });
});
