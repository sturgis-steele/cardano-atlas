import { NextResponse } from "next/server";
import { config } from "@/lib/config";
import { envelope } from "@/lib/api";
import { getDashboardMetrics } from "@/lib/services/metrics";

export const revalidate = 300;

export async function GET() {
  const data = await getDashboardMetrics();

  return NextResponse.json(
    envelope(data, {
      cacheTtlSeconds: config.cache.liveMetricsSeconds,
      source: data.stats.source,
      confidence: data.stats.confidence
    })
  );
}
