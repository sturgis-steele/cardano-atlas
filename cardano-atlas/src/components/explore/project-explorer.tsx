"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, LayoutGrid, Map, Search, SlidersHorizontal, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ProjectSubmissionForm } from "@/components/explore/project-submission-form";
import { filterProjects } from "@/lib/services/search";
import type { EcosystemProject, ProjectCategory, ProjectStatus } from "@/lib/types";
import { formatCompact, formatUsd } from "@/lib/utils";

type ProjectExplorerProps = {
  projects: EcosystemProject[];
  initialQuery?: string;
};

const statuses: Array<ProjectStatus | "All"> = ["All", "live", "beta", "research", "paused", "archived"];

export function ProjectExplorer({ projects, initialQuery = "" }: ProjectExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const [status, setStatus] = useState<ProjectStatus | "All">("All");
  const [sort, setSort] = useState<"trending" | "name" | "tvl" | "activity" | "newest">("trending");
  const [selected, setSelected] = useState<EcosystemProject | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category))).sort()] as Array<ProjectCategory | "All">,
    [projects]
  );

  const filtered = useMemo(
    () => filterProjects(projects, { query, category, status, sort }),
    [category, projects, query, sort, status]
  );

  const newProjects = useMemo(
    () => projects.slice().sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, 4),
    [projects]
  );

  return (
    <div className="space-y-8">
      <div className="rounded-lg border border-border bg-card p-4 shadow-panel">
        <div className="grid gap-3 lg:grid-cols-[1fr_180px_160px_170px_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, sector, tag" className="pl-9" />
          </div>
          <Select value={category} onChange={(event) => setCategory(event.target.value as ProjectCategory | "All")}>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
          <Select value={status} onChange={(event) => setStatus(event.target.value as ProjectStatus | "All")}>
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
          <Select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)}>
            <option value="trending">Trending</option>
            <option value="activity">Activity</option>
            <option value="tvl">TVL</option>
            <option value="newest">Newest</option>
            <option value="name">Name</option>
          </Select>
          <Link
            href="/ecosystem"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border px-3 text-sm font-medium transition hover:bg-muted"
          >
            <Map className="h-4 w-4" />
            Map
          </Link>
        </div>
      </div>

      <section className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {newProjects.map((project) => (
          <button
            key={project.slug}
            type="button"
            onClick={() => setSelected(project)}
            className="rounded-lg border border-border bg-card p-4 text-left transition hover:-translate-y-0.5 hover:border-primary/50"
          >
            <Badge tone="blue">New / Updated</Badge>
            <h3 className="mt-3 font-semibold">{project.name}</h3>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{project.summary}</p>
          </button>
        ))}
      </section>

      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Project directory</h2>
          <p className="text-sm text-muted-foreground">{filtered.length} results from the current catalog.</p>
        </div>
        <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
          <LayoutGrid className="h-4 w-4" />
          Rich cards
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project) => (
          <Card key={project.slug} className="overflow-hidden transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-glow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge tone={project.status === "live" ? "green" : "amber"}>{project.status}</Badge>
                  <h3 className="mt-3 text-lg font-semibold">{project.name}</h3>
                </div>
                <a
                  href={project.website}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-border p-2 text-muted-foreground hover:text-primary"
                  aria-label={`Open ${project.name}`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{project.summary}</p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                <span className="rounded-md bg-muted p-2">
                  <strong className="block text-sm text-foreground">{formatUsd(project.metrics.tvlUsd)}</strong>
                  TVL
                </span>
                <span className="rounded-md bg-muted p-2">
                  <strong className="block text-sm text-foreground">{formatCompact(project.metrics.tx24h)}</strong>
                  Tx
                </span>
                <span className="rounded-md bg-muted p-2">
                  <strong className="block text-sm text-foreground">{project.metrics.trendScore}</strong>
                  Score
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} tone="muted">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button type="button" variant="ghost" onClick={() => setSelected(project)}>
                  Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-10 text-center">
          <SlidersHorizontal className="mx-auto h-8 w-8 text-muted-foreground" />
          <h3 className="mt-4 font-semibold">No projects match those filters</h3>
          <p className="mt-2 text-sm text-muted-foreground">Try a broader category, or submit the project for review.</p>
        </div>
      ) : null}

      <ProjectSubmissionForm />

      {selected ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/72 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-lg border border-border bg-card p-6 shadow-panel">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge tone="green">{selected.category}</Badge>
                <h2 className="mt-3 text-2xl font-semibold">{selected.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{selected.status} · {selected.metrics.confidence} metrics</p>
              </div>
              <Button type="button" variant="outline" size="icon" onClick={() => setSelected(null)} aria-label="Close details">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-5 leading-7 text-muted-foreground">{selected.description}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              <div className="rounded-md bg-muted p-3">
                <div className="text-lg font-semibold">{formatUsd(selected.metrics.tvlUsd)}</div>
                <div className="text-xs text-muted-foreground">TVL</div>
              </div>
              <div className="rounded-md bg-muted p-3">
                <div className="text-lg font-semibold">{formatCompact(selected.metrics.volume24hUsd)}</div>
                <div className="text-xs text-muted-foreground">Volume</div>
              </div>
              <div className="rounded-md bg-muted p-3">
                <div className="text-lg font-semibold">{formatCompact(selected.metrics.activeAddresses24h)}</div>
                <div className="text-xs text-muted-foreground">Active</div>
              </div>
              <div className="rounded-md bg-muted p-3">
                <div className="text-lg font-semibold">{selected.metrics.trendScore}</div>
                <div className="text-xs text-muted-foreground">Trend</div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {selected.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-border px-3 text-sm hover:bg-muted"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
