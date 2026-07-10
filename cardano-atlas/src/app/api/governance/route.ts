import { NextResponse } from "next/server";
import { config } from "@/lib/config";
import { envelope } from "@/lib/api";
import { listGovernance } from "@/lib/data/repository";

export const revalidate = 900;

export async function GET() {
  return NextResponse.json(
    envelope(await listGovernance(), {
      cacheTtlSeconds: config.cache.governanceSeconds,
      source: "official",
      confidence: "cached"
    })
  );
}
