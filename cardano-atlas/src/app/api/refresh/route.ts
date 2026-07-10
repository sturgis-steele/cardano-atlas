import { NextResponse } from "next/server";
import { invalidateRepositoryCache } from "@/lib/data/repository";
import { getDashboardMetrics } from "@/lib/services/metrics";

export async function POST() {
  invalidateRepositoryCache();
  const data = await getDashboardMetrics();

  return NextResponse.json({
    status: "refreshed",
    generatedAt: new Date().toISOString(),
    data
  });
}
