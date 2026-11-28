import { describe, expect, it } from "vitest";
import {
  formatEuroFromCents,
  formatEventDate,
  formatEventDateTime,
  formatSpotsRemaining,
} from "./format";

describe("format helpers", () => {
  it("formats dates and handles invalid values", () => {
    expect(formatEventDate(null)).toBe("");
    expect(formatEventDate("not-a-date")).toBe("not-a-date");
    expect(formatEventDate("2026-12-12T10:00:00.000Z")).toMatch(/Dec/);
    expect(formatEventDateTime("2026-12-12T10:00:00.000Z")).toMatch(/December/);
    expect(formatEventDateTime("")).toBe("");
    expect(formatEventDateTime("not-a-date")).toBe("not-a-date");
    expect(formatEventDateTime(null)).toBe("");
  });

  it("formats euros and spots", () => {
    expect(formatEuroFromCents(2500)).toMatch(/25/);
    expect(formatSpotsRemaining(null)).toBeNull();
    expect(formatSpotsRemaining(undefined)).toBeNull();
    expect(formatSpotsRemaining(0)).toBe("Sold out");
    expect(formatSpotsRemaining(1)).toBe("1 spot remaining");
    expect(formatSpotsRemaining(3)).toBe("3 spots remaining");
  });
});
