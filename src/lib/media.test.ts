import { describe, expect, it } from "vitest";
import { fittedWixSrc } from "./media";

const original =
  "https://static.wixstatic.com/media/11062b_fe72f19e3c4246d7926fa63b6758a74f~mv2.jpeg";

describe("fittedWixSrc", () => {
  it("rewrites a Wix raster to a fitted CDN variant", () => {
    expect(fittedWixSrc(original, 960)).toBe(
      "https://static.wixstatic.com/media/11062b_fe72f19e3c4246d7926fa63b6758a74f~mv2.jpeg/v1/fit/w_960,h_960,q_75,enc_auto/11062b_fe72f19e3c4246d7926fa63b6758a74f~mv2.jpeg",
    );
  });

  it("leaves non-Wix, svg, and already transformed URLs unchanged", () => {
    expect(fittedWixSrc("/home/hero.jpg", 960)).toBeNull();
    expect(fittedWixSrc("https://cdn.example/cover.jpg", 960)).toBeNull();
    expect(
      fittedWixSrc("https://static.wixstatic.com/media/logo.svg", 960),
    ).toBeNull();
    expect(fittedWixSrc(`${original}/v1/fit/w_100,h_100,q_75,enc_auto/cover.jpg`, 960)).toBeNull();
  });
});
