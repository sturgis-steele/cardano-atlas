import { NextRequest, NextResponse } from "next/server";
import { config } from "@/lib/config";
import { envelope } from "@/lib/api";
import { getProject } from "@/lib/data/repository";

export const revalidate = 1800;

export async function GET(_request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const project = await getProject(slug);

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  return NextResponse.json(
    envelope(project, {
      cacheTtlSeconds: config.cache.catalogSeconds,
      source: project.metrics.source,
      confidence: project.metrics.confidence
    })
  );
}
