"use client";

import { useEffect } from "react";

/**
 * Publishes the real visible viewport height as --app-height.
 * iOS Safari's svh/dvh units often leave a strip of the next section
 * visible under the browser chrome; visualViewport matches what the
 * user actually sees.
 */
export function ViewportHeight() {
  useEffect(() => {
    const sync = () => {
      const height = window.visualViewport?.height ?? window.innerHeight;
      document.documentElement.style.setProperty(
        "--app-height",
        `${Math.round(height)}px`,
      );
    };

    sync();
    window.addEventListener("resize", sync);
    window.visualViewport?.addEventListener("resize", sync);
    window.visualViewport?.addEventListener("scroll", sync);

    return () => {
      window.removeEventListener("resize", sync);
      window.visualViewport?.removeEventListener("resize", sync);
      window.visualViewport?.removeEventListener("scroll", sync);
    };
  }, []);

  return null;
}
