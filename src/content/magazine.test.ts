import { describe, expect, it } from "vitest";
import {
  getCurrentIssue,
  getIssueBySlug,
  getPastIssues,
  magazine,
} from "./magazine";

describe("magazine content", () => {
  it("marks issue 4 as current and lists earlier issues in the archive", () => {
    expect(getCurrentIssue().number).toBe(4);
    expect(getPastIssues().map((issue) => issue.number)).toEqual([3, 2, 1]);
    expect(getIssueBySlug("issue-1")?.title).toBe("Issue 1");
    expect(magazine.issues.every((issue) => issue.embedSrc === null)).toBe(true);
  });
});
