import { NextResponse } from "next/server";
import { config } from "@/lib/config";
import { envelope } from "@/lib/api";
import { listRoadmap } from "@/lib/data/repository";

export const revalidate = 3600;

export async function GET() {
  return NextResponse.json(
    envelope(await listRoadmap(), {
      cacheTtlSeconds: config.cache.roadmapSeconds,
      source: "official",
      confidence: "cached"
    })
  );
}
