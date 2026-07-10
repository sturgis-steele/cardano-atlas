import { NextResponse } from "next/server";
import { config } from "@/lib/config";
import { envelope } from "@/lib/api";
import { listFeed } from "@/lib/data/repository";

export const revalidate = 300;

export async function GET() {
  return NextResponse.json(
    envelope(await listFeed(), {
      cacheTtlSeconds: config.cache.liveMetricsSeconds,
      source: "mixed",
      confidence: "cached"
    })
  );
}
