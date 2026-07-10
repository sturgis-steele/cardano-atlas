import { config } from "@/lib/config";
import { fetchText } from "@/lib/integrations/http";

export type OfficialSourceHealth = {
  roadmapReachable: boolean;
  catalystReachable: boolean;
  governanceReachable: boolean;
  checkedAt: string;
};

async function isReachable(url: string) {
  try {
    const html = await fetchText(url, { timeoutMs: 6000 });
    return html.length > 100;
  } catch {
    return false;
  }
}

export async function getOfficialSourceHealth(): Promise<OfficialSourceHealth> {
  const [roadmapReachable, catalystReachable, governanceReachable] = await Promise.all([
    isReachable(config.official.roadmapUrl),
    isReachable(config.official.catalystUrl),
    isReachable(config.official.governanceUrl)
  ]);

  return {
    roadmapReachable,
    catalystReachable,
    governanceReachable,
    checkedAt: new Date().toISOString()
  };
}
