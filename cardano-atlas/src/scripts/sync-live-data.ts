import { invalidateRepositoryCache } from "@/lib/data/repository";
import { getDashboardMetrics } from "@/lib/services/metrics";

async function main() {
  invalidateRepositoryCache();
  const metrics = await getDashboardMetrics();
  console.log("Live data sync completed");
  console.log(JSON.stringify(metrics.stats, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
