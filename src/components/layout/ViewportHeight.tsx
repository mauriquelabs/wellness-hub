"use client";

import { useEffect } from "react";

const SYNC_SCRIPT = `
(function () {
  function syncAppHeight() {
    var visual = window.visualViewport ? window.visualViewport.height : 0;
    // Prefer the larger value: on iOS Safari, visualViewport is the area
    // above the floating chrome while layout/innerHeight is taller. Using
    // only visualViewport leaves the next section peeking under the bar.
    var height = Math.max(window.innerHeight || 0, visual || 0);
    if (!height) return;
    document.documentElement.style.setProperty(
      "--app-height",
      Math.round(height) + "px"
    );
  }
  syncAppHeight();
  window.addEventListener("resize", syncAppHeight);
  window.addEventListener("orientationchange", syncAppHeight);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncAppHeight);
  }
})();
`;

/** Inline bootstrap so --app-height exists before first paint. */
export function ViewportHeightScript() {
  return (
    <script
      // Runs before hydration; keep this a plain IIFE string.
      dangerouslySetInnerHTML={{ __html: SYNC_SCRIPT }}
    />
  );
}

/**
 * Keeps --app-height in sync after hydration (orientation, chrome show/hide).
 */
export function ViewportHeight() {
  useEffect(() => {
    const sync = () => {
      const visual = window.visualViewport?.height ?? 0;
      const height = Math.max(window.innerHeight || 0, visual);
      if (!height) return;
      document.documentElement.style.setProperty(
        "--app-height",
        `${Math.round(height)}px`,
      );
    };

    sync();
    window.addEventListener("resize", sync);
    window.addEventListener("orientationchange", sync);
    window.visualViewport?.addEventListener("resize", sync);

    return () => {
      window.removeEventListener("resize", sync);
      window.removeEventListener("orientationchange", sync);
      window.visualViewport?.removeEventListener("resize", sync);
    };
  }, []);

  return null;
}
