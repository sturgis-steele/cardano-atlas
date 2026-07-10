import { describe, expect, it } from "vitest";
import { seedProjects } from "@/lib/data/seed";
import { filterProjects } from "@/lib/services/search";

describe("filterProjects", () => {
  it("filters by category and query", () => {
    const results = filterProjects(seedProjects, {
      category: "DeFi",
      query: "lending",
      sort: "trending"
    });

    expect(results.map((project) => project.slug)).toContain("liqwid");
    expect(results.every((project) => project.category === "DeFi")).toBe(true);
  });

  it("sorts by activity", () => {
    const results = filterProjects(seedProjects, {
      sort: "activity"
    });

    expect(results[0].metrics.tx24h ?? 0).toBeGreaterThanOrEqual(results[1].metrics.tx24h ?? 0);
  });
});
