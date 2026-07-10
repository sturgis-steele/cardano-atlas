import { NextRequest, NextResponse } from "next/server";
import { config } from "@/lib/config";
import { envelope } from "@/lib/api";
import { listTools } from "@/lib/data/repository";
import { filterTools } from "@/lib/services/search";

export const revalidate = 1800;

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const tools = filterTools(await listTools(), query);

  return NextResponse.json(
    envelope(tools, {
      cacheTtlSeconds: config.cache.catalogSeconds,
      source: "seed",
      confidence: "seed"
    })
  );
}
