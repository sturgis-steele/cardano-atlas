import { HeroDashboard } from "@/components/dashboard/hero-dashboard";
import { HomePanels } from "@/components/dashboard/home-panels";
import { listFeed, listRoadmap } from "@/lib/data/repository";
import { getDashboardMetrics } from "@/lib/services/metrics";

export default async function HomePage() {
  const [{ stats, network, trending, mostActive }, feed, roadmap] = await Promise.all([
    getDashboardMetrics(),
    listFeed(),
    listRoadmap()
  ]);

  return (
    <>
      <HeroDashboard stats={stats} network={network} />
      <HomePanels trending={trending} mostActive={mostActive} feed={feed} roadmap={roadmap} />
    </>
  );
}
