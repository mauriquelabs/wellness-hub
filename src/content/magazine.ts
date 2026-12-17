/**
 * Greystones & Beyond Magazine — Flipsnack editions.
 *
 * Issues 1–3 embedSrc values come from the live Wix magazine page
 * (thewellnesshubireland.com/general-7-1 → player.flipsnack.com hashes).
 * Issue 4 stays null until the client shares Share → Embed.
 */
export type MagazineIssue = {
  slug: string;
  number: number;
  title: string;
  season: string;
  lede: string;
  /** Flipsnack iframe src from Share → Embed (player.flipsnack.com). */
  embedSrc: string | null;
  /** Public Flipsnack page, used as a fallback “Open on Flipsnack” link. */
  externalUrl: string | null;
  current?: boolean;
};

export const magazine = {
  title: "Our Magazine",
  brand: "Greystones & Beyond Magazine",
  lede: "We launched Greystones & Beyond Magazine in the summer of 2025 as the storytelling and communication vehicle of the Greystones Wellness Hub. While Greystones remains our home and heart, the magazine is expanding to feature people, services, and stories from across Ireland. It is free for everyone to enjoy, with production costs supported through advertising. From 2026 we plan two seasonal issues: Summer and Winter.",
  pendingTitle: "Flipbook coming soon",
  pendingBody:
    "The interactive reader will appear here once the Flipsnack embed link is added. Check back shortly, or ask us for the direct link.",
  archiveTitle: "Past editions",
  archiveLede: "Earlier issues of Greystones & Beyond Magazine.",
  openExternal: "Open on Flipsnack",
  issues: [
    {
      slug: "issue-4",
      number: 4,
      title: "Issue 4",
      season: "Latest edition",
      lede: "The newest Greystones & Beyond Magazine — browse every page without leaving the site.",
      embedSrc: null,
      externalUrl: null,
      current: true,
    },
    {
      slug: "issue-3",
      number: 3,
      title: "Issue 3",
      season: "Wellbeing, Lifestyle & Beyond",
      lede: "Greystones & Beyond Magazine — third edition.",
      embedSrc:
        "https://player.flipsnack.com?hash=RUJGRkI1OUJEQzkrdWtmdmFsOTFjaQ==",
      externalUrl: null,
    },
    {
      slug: "issue-2",
      number: 2,
      title: "Issue 2",
      season: "A Community-Led Guide to Wellbeing & Lifestyle",
      lede: "Greystones & Beyond Magazine — second edition.",
      embedSrc:
        "https://player.flipsnack.com?hash=RUJGRkI1OUJEQzkremhmNDNqOXh1Mw==",
      externalUrl: null,
    },
    {
      slug: "issue-1",
      number: 1,
      title: "Issue 1",
      season: "A Community-Led Guide to Wellbeing & Lifestyle",
      lede: "Greystones & Beyond Magazine — first edition.",
      embedSrc:
        "https://player.flipsnack.com?hash=RUJGRkI1OUJEQzkrYzNzNGlzbHBtYQ==",
      externalUrl: null,
    },
  ] satisfies readonly MagazineIssue[],
} as const;

export function getCurrentIssue(): MagazineIssue {
  return magazine.issues.find((issue) => issue.current) ?? magazine.issues[0];
}

export function getPastIssues(): MagazineIssue[] {
  return magazine.issues.filter((issue) => !issue.current);
}

export function getIssueBySlug(slug: string): MagazineIssue | undefined {
  return magazine.issues.find((issue) => issue.slug === slug);
}
