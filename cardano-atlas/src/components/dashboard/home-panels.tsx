import Link from "next/link";
import { ArrowUpRight, Clock3, Flame, Layers3, RadioTower } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { EcosystemProject, FeedItem, RoadmapItem } from "@/lib/types";
import { formatCompact, formatUsd } from "@/lib/utils";

type HomePanelsProps = {
  trending: EcosystemProject[];
  mostActive: EcosystemProject[];
  feed: FeedItem[];
  roadmap: RoadmapItem[];
};

export function HomePanels({ trending, mostActive, feed, roadmap }: HomePanelsProps) {
  const activeRoadmap = roadmap.filter((item) => item.status === "active" || item.status === "research");

  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
      <div className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Badge tone="green">Discovery</Badge>
            <h2 className="mt-3 text-2xl font-semibold">Most active right now</h2>
          </div>
          <Link href="/explore" className="text-sm text-primary hover:underline">
            Full directory
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {mostActive.map((project) => (
            <Link
              key={project.slug}
              href={`/explore?project=${project.slug}`}
              className="rounded-lg border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-glow"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{project.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{project.summary}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <span className="rounded-md bg-muted px-2 py-2">
                  <strong className="block text-sm text-foreground">{formatCompact(project.metrics.tx24h)}</strong>
                  Tx 24h
                </span>
                <span className="rounded-md bg-muted px-2 py-2">
                  <strong className="block text-sm text-foreground">{formatUsd(project.metrics.tvlUsd)}</strong>
                  TVL
                </span>
                <span className="rounded-md bg-muted px-2 py-2">
                  <strong className="block text-sm text-foreground">{project.metrics.trendScore}</strong>
                  Trend
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-5">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-primary" />
              Trending clusters
            </CardTitle>
            <CardDescription>Momentum based on activity, watch interest, and ecosystem relevance.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {trending.slice(0, 5).map((project) => (
                <div key={project.slug} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{project.name}</div>
                    <div className="text-xs text-muted-foreground">{project.category}</div>
                  </div>
                  <div className="h-2 w-28 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${project.metrics.trendScore}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers3 className="h-4 w-4 text-primary" />
              Upgrade highlights
            </CardTitle>
            <CardDescription>Roadmap items with ecosystem impact.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activeRoadmap.slice(0, 3).map((item) => (
                <Link key={item.id} href="/roadmap" className="block rounded-md border border-border p-3 hover:bg-muted">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium">{item.title}</span>
                    <Badge tone={item.status === "active" ? "green" : "blue"}>{item.status}</Badge>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">{item.impact}</p>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RadioTower className="h-4 w-4 text-primary" />
              Keeping up
            </CardTitle>
            <CardDescription>Latest local feed assembled from projects, roadmap, and governance.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {feed.slice(0, 5).map((item) => (
                <Link key={item.id} href={item.href} className="flex gap-3 rounded-md p-2 hover:bg-muted">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    <span className="block text-sm font-medium">{item.title}</span>
                    <span className="line-clamp-2 text-xs leading-5 text-muted-foreground">{item.summary}</span>
                  </span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
