import { getEcosystemStats, getNetworkSnapshot, listProjects } from "@/lib/data/repository";

export async function getDashboardMetrics() {
  const [stats, network, projects] = await Promise.all([
    getEcosystemStats(),
    getNetworkSnapshot(),
    listProjects()
  ]);

  const mostActive = projects
    .slice()
    .sort((a, b) => (b.metrics.tx24h ?? 0) - (a.metrics.tx24h ?? 0))
    .slice(0, 5);

  const trending = projects
    .slice()
    .sort((a, b) => b.metrics.trendScore - a.metrics.trendScore)
    .slice(0, 6);

  return {
    stats,
    network,
    mostActive,
    trending
  };
}
