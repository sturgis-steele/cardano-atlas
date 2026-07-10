import { NextResponse } from "next/server";
import { config } from "@/lib/config";
import { getEcosystemStats } from "@/lib/data/repository";
import { getOfficialSourceHealth } from "@/lib/integrations/official-sources";

export const revalidate = 300;

export async function GET() {
  const [stats, officialSources] = await Promise.all([getEcosystemStats(), getOfficialSourceHealth()]);

  return NextResponse.json({
    status: "ok",
    generatedAt: new Date().toISOString(),
    dataMode: {
      blockfrostConfigured: Boolean(config.blockfrost.projectId),
      databaseConfigured: Boolean(config.databaseUrl),
      currentMetricSource: stats.source,
      confidence: stats.confidence
    },
    officialSources
  });
}
