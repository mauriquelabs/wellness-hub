import { describe, expect, it } from "vitest";
import {
  getCurrentIssue,
  getIssueBySlug,
  getPastIssues,
  magazine,
} from "./magazine";

describe("magazine content", () => {
  it("marks issue 4 as current and wires Wix Flipsnack embeds for 1–3", () => {
    expect(getCurrentIssue().number).toBe(4);
    expect(getCurrentIssue().embedSrc).toBeNull();
    expect(getPastIssues().map((issue) => issue.number)).toEqual([3, 2, 1]);
    expect(getIssueBySlug("issue-1")?.title).toBe("Issue 1");
    expect(getIssueBySlug("issue-3")?.embedSrc).toContain("player.flipsnack.com");
    expect(getIssueBySlug("issue-2")?.embedSrc).toContain("player.flipsnack.com");
    expect(getIssueBySlug("issue-1")?.embedSrc).toContain("player.flipsnack.com");
    expect(magazine.title).toBe("Our Magazine");
  });
});
