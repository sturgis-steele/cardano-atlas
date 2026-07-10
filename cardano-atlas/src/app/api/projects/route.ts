import { NextRequest, NextResponse } from "next/server";
import { config } from "@/lib/config";
import { envelope } from "@/lib/api";
import { listProjects } from "@/lib/data/repository";
import { filterProjects } from "@/lib/services/search";
import type { ProjectCategory, ProjectStatus } from "@/lib/types";
import { projectQuerySchema } from "@/lib/validation";

export const revalidate = 1800;

export async function GET(request: NextRequest) {
  const searchParams = Object.fromEntries(request.nextUrl.searchParams.entries());
  const query = projectQuerySchema.parse(searchParams);
  const projects = await listProjects();

  const data = filterProjects(projects, {
    query: query.q,
    category: (query.category as ProjectCategory | "All" | undefined) ?? "All",
    status: (query.status as ProjectStatus | "All" | undefined) ?? "All",
    tag: query.tag,
    sort: query.sort ?? "trending"
  });

  return NextResponse.json(
    envelope(data, {
      cacheTtlSeconds: config.cache.catalogSeconds,
      source: "mixed",
      confidence: data.some((project) => project.metrics.confidence === "live") ? "live" : "seed"
    })
  );
}
