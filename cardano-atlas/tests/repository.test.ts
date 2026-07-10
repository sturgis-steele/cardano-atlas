import { describe, expect, it } from "vitest";
import { getEcosystemStats, listProjects, listTools } from "@/lib/data/repository";

describe("repository seed fallback", () => {
  it("returns seeded catalog data without a database", async () => {
    const [projects, tools] = await Promise.all([listProjects(), listTools()]);

    expect(projects.length).toBeGreaterThan(8);
    expect(tools.length).toBeGreaterThan(4);
  });

  it("aggregates ecosystem stats", async () => {
    const stats = await getEcosystemStats();

    expect(stats.totalProjects).toBeGreaterThan(0);
    expect(stats.liveProjects).toBeGreaterThan(0);
    expect(stats.totalTvlUsd).toBeGreaterThan(0);
  });
});
