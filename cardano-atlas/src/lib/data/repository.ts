import { config } from "@/lib/config";
import { cache } from "@/lib/data/cache";
import { getSql, hasDatabase } from "@/lib/data/db";
import {
  seedFeed,
  seedGovernance,
  seedNetworkSnapshot,
  seedProjects,
  seedRoadmap,
  seedTools
} from "@/lib/data/seed";
import { getBlockfrostSnapshot } from "@/lib/integrations/blockfrost";
import { getKoiosSnapshot } from "@/lib/integrations/koios";
import type {
  EcosystemProject,
  EcosystemStats,
  EcosystemTool,
  FeedItem,
  GovernanceProposal,
  NetworkSnapshot,
  ProjectSubmissionInput,
  RoadmapItem
} from "@/lib/types";
import { stableNow, toSlug } from "@/lib/utils";

type ProjectRow = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  category: EcosystemProject["category"];
  status: EcosystemProject["status"];
  website: string;
  docs_url?: string;
  github_url?: string;
  x_url?: string;
  logo_url?: string;
  launched_at?: string;
  tags: string[];
  metrics: EcosystemProject["metrics"];
  links: EcosystemProject["links"];
  source: EcosystemProject["source"];
  updated_at: string;
};

function projectFromRow(row: ProjectRow): EcosystemProject {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    summary: row.summary,
    description: row.description,
    category: row.category,
    status: row.status,
    website: row.website,
    docsUrl: row.docs_url,
    githubUrl: row.github_url,
    xUrl: row.x_url,
    logoUrl: row.logo_url,
    launchedAt: row.launched_at,
    tags: row.tags ?? [],
    links: row.links ?? [],
    metrics: row.metrics,
    map: seedProjects.find((project) => project.slug === row.slug)?.map ?? {
      x: 400,
      y: 300,
      cluster: row.category,
      radius: 18
    },
    source: row.source,
    updatedAt: row.updated_at
  };
}

export async function listProjects(): Promise<EcosystemProject[]> {
  return cache.getOrSet("projects:list", config.cache.catalogSeconds, async () => {
    if (!hasDatabase()) return seedProjects;

    try {
      const sql = await getSql();
      const rows = await sql<ProjectRow[]>`
        select id, slug, name, summary, description, category, status, website,
          docs_url, github_url, x_url, logo_url, launched_at, tags, metrics, links,
          source, updated_at
        from projects
        order by updated_at desc
      `;
      return rows.map(projectFromRow);
    } catch (error) {
      console.warn("Database project read failed; falling back to seed data", error);
      return seedProjects;
    }
  });
}

export async function getProject(slug: string) {
  const projects = await listProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function listTools(): Promise<EcosystemTool[]> {
  return cache.getOrSet("tools:list", config.cache.catalogSeconds, async () => seedTools);
}

export async function listRoadmap(): Promise<RoadmapItem[]> {
  return cache.getOrSet("roadmap:list", config.cache.roadmapSeconds, async () => seedRoadmap);
}

export async function listGovernance(): Promise<GovernanceProposal[]> {
  return cache.getOrSet("governance:list", config.cache.governanceSeconds, async () => seedGovernance);
}

export async function getNetworkSnapshot(): Promise<NetworkSnapshot> {
  return cache.getOrSet("network:snapshot", config.cache.liveMetricsSeconds, async () => {
    const blockfrost = await getBlockfrostSnapshot();
    if (blockfrost) return blockfrost;

    const koios = await getKoiosSnapshot();
    if (koios) {
      return {
        ...seedNetworkSnapshot,
        ...koios,
        transactions24h: seedNetworkSnapshot.transactions24h,
        activeAddresses24h: seedNetworkSnapshot.activeAddresses24h
      };
    }

    return seedNetworkSnapshot;
  });
}

export async function getEcosystemStats(): Promise<EcosystemStats> {
  const [projects, tools, governance, network] = await Promise.all([
    listProjects(),
    listTools(),
    listGovernance(),
    getNetworkSnapshot()
  ]);

  const totalTvlUsd = projects.reduce((total, project) => total + (project.metrics.tvlUsd ?? 0), 0);
  const projectTx = projects.reduce((total, project) => total + (project.metrics.tx24h ?? 0), 0);
  const projectActive = projects.reduce(
    (total, project) => total + (project.metrics.activeAddresses24h ?? 0),
    0
  );

  return {
    totalProjects: projects.length,
    liveProjects: projects.filter((project) => project.status === "live").length,
    totalTools: tools.length,
    totalTvlUsd,
    transactions24h: network.transactions24h ?? projectTx,
    activeAddresses24h: network.activeAddresses24h ?? projectActive,
    governanceActions: governance.filter((proposal) => proposal.status === "active").length,
    source: network.source,
    confidence: network.confidence,
    lastSyncedAt: network.lastSyncedAt
  };
}

export async function listFeed(): Promise<FeedItem[]> {
  const [feed, projects, roadmap, governance] = await Promise.all([
    Promise.resolve(seedFeed),
    listProjects(),
    listRoadmap(),
    listGovernance()
  ]);

  const generated: FeedItem[] = [
    ...projects
      .slice()
      .sort((a, b) => b.metrics.trendScore - a.metrics.trendScore)
      .slice(0, 3)
      .map((project) => ({
        id: `feed-project-${project.slug}`,
        kind: "project" as const,
        title: `${project.name} activity trending`,
        summary: `${project.category} project with a ${project.metrics.trendScore}/100 ecosystem momentum score.`,
        href: `/explore?project=${project.slug}`,
        timestamp: project.updatedAt
      })),
    ...roadmap
      .filter((item) => item.status === "active")
      .map((item) => ({
        id: `feed-roadmap-${item.id}`,
        kind: "roadmap" as const,
        title: `${item.era}: ${item.title}`,
        summary: item.impact,
        href: "/roadmap",
        timestamp: item.updatedAt
      })),
    ...governance
      .filter((proposal) => proposal.status === "active")
      .map((proposal) => ({
        id: `feed-governance-${proposal.id}`,
        kind: "governance" as const,
        title: proposal.title,
        summary: proposal.summary,
        href: "/governance",
        timestamp: proposal.updatedAt
      }))
  ];

  return [...generated, ...feed].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

export async function createProjectSubmission(input: ProjectSubmissionInput) {
  const payload = {
    ...input,
    slug: toSlug(input.name),
    receivedAt: stableNow()
  };

  if (!hasDatabase()) {
    return {
      id: `submission-${payload.slug}-${Date.now()}`,
      moderationStatus: "pending" as const,
      stored: "memory" as const,
      payload
    };
  }

  try {
    const sql = await getSql();
    const [row] = await sql<{ id: string; moderation_status: "pending" }[]>`
      insert into project_submissions (project_slug, payload, wallet_address, wallet_signature)
      values (${payload.slug}, ${sql.json(payload)}, ${input.walletAddress ?? null}, ${input.walletSignature ?? null})
      returning id, moderation_status
    `;

    return {
      id: row.id,
      moderationStatus: row.moderation_status,
      stored: "database" as const,
      payload
    };
  } catch (error) {
    console.warn("Database submission write failed; returning in-memory receipt", error);
    return {
      id: `submission-${payload.slug}-${Date.now()}`,
      moderationStatus: "pending" as const,
      stored: "memory" as const,
      payload
    };
  }
}

export function invalidateRepositoryCache() {
  cache.invalidate();
}
