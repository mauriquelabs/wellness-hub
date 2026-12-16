export type HomeEvent = {
  title: string;
  date: string;
  place: string;
  action: string;
  href: string;
  badge?: string;
  image?: {
    src: string;
    alt: string;
  };
};

export const home = {
  heroLines: ["Greystones", "& Beyond"],
  heroLede:
    "Issue 4 of the magazine is out — people, places, and lifestyle by the sea.",
  heroImage: {
    src: "/home/pillar-magazine.jpg",
    alt: "Greystones & Beyond Magazine",
  },
  photoCredit: "Greystones & Beyond Magazine",
  primaryCta: "Read Issue 4",
  primaryHref: "/magazine",
  secondaryCta: "Past editions",
  secondaryHref: "/magazine#archive",
  secondaryExternal: false,
  /** @deprecated Prefer primaryHref — kept for soft-launch test compatibility. */
  bookCta: "Read Issue 4",
  bookHref: "/magazine",
  appCta: "Past editions",
  upcoming: {
    title: "Coming Up Next",
    events: [] satisfies readonly HomeEvent[],
  },
  archive: {
    title: "Browse past editions",
    body: "Issues 1–3 live in the magazine archive. Flip through each edition on the site once the Flipsnack links are in place.",
    cta: "Open archive",
    href: "/magazine#archive",
  },
  newsletter: {
    title: "Stay close to the magazine",
    body: "Subscribe for new editions and stories from Greystones & Beyond.",
    submit: "Submit",
    success: "Thanks for submitting.",
  },
};
