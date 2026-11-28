import { describe, expect, it } from "vitest";
import { firstParam, hrefWithQuery } from "./search-params";

describe("search-params helpers", () => {
  it("reads first params", () => {
    expect(firstParam(undefined)).toBeUndefined();
    expect(firstParam("cursor")).toBe("cursor");
    expect(firstParam(["a", "b"])).toBe("a");
  });

  it("builds hrefs", () => {
    expect(hrefWithQuery("/events", {})).toBe("/events");
    expect(hrefWithQuery("/events", { cursor: undefined, tag: "" })).toBe("/events");
    expect(hrefWithQuery("/directory", { kind: "business", cursor: "c1" })).toBe(
      "/directory?kind=business&cursor=c1",
    );
  });
});
