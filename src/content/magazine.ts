/**
 * Greystones & Beyond Magazine — Flipsnack editions.
 *
 * When the client sends Share → Embed codes, paste each iframe `src` into
 * `embedSrc`. Leave null to show the on-page placeholder until then.
 * Optional `externalUrl` is a public Flipsnack link (opens in a new tab).
 */
export type MagazineIssue = {
  slug: string;
  number: number;
  title: string;
  season: string;
  lede: string;
  /** Flipsnack iframe src from Share → Embed (CloudFront or flipsnack.com). */
  embedSrc: string | null;
  /** Public Flipsnack page, used as a fallback “Open on Flipsnack” link. */
  externalUrl: string | null;
  current?: boolean;
};

export const magazine = {
  title: "Greystones & Beyond Magazine",
  lede: "Our community, our people, our lifestyle — read each edition in the page-flip player.",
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
      season: "Previous edition",
      lede: "Stories and lifestyle from around Greystones & Beyond.",
      embedSrc: null,
      externalUrl: null,
    },
    {
      slug: "issue-2",
      number: 2,
      title: "Issue 2",
      season: "Previous edition",
      lede: "Stories and lifestyle from around Greystones & Beyond.",
      embedSrc: null,
      externalUrl: null,
    },
    {
      slug: "issue-1",
      number: 1,
      title: "Issue 1",
      season: "Previous edition",
      lede: "The first edition of Greystones & Beyond Magazine.",
      embedSrc: null,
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
