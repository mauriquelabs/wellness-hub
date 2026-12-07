import { describe, expect, it } from "vitest";
import { eventRead } from "@/test/fixtures";
import { eventAction, eventToCard, eventToFeature } from "./events";

describe("events helpers", () => {
  it("labels actions and maps cards", () => {
    expect(eventAction("free_rsvp")).toBe("RSVP");
    expect(eventAction("paid_ticket")).toBe("Buy Tickets");

    expect(
      eventToCard({
        ...eventRead,
        membership_offer: true,
        venue: null,
      }),
    ).toEqual({
      title: "Festive Pilates",
      date: expect.any(String),
      place: "To be confirmed",
      action: "RSVP",
      href: "/events/festive-pilates",
      badge: "Membership Offer",
    });

    expect(eventToCard(eventRead).place).toBe("The Hub");
    expect(eventToCard(eventRead).badge).toBeUndefined();
  });

  it("adds a cover when mapping a home feature", () => {
    expect(eventToFeature(eventRead).image).toEqual({
      src: "https://cdn.example.com/cover.jpg",
      alt: "Cover",
    });

    expect(eventToFeature({ ...eventRead, cover_image: null }).image).toBeUndefined();
  });
});
