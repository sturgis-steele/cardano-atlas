"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Code2, Search, ShieldCheck, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { filterTools } from "@/lib/services/search";
import type { EcosystemTool } from "@/lib/types";

type ToolsDirectoryProps = {
  tools: EcosystemTool[];
};

const maturityTone = {
  production: "green",
  beta: "blue",
  experimental: "amber"
} as const;

export function ToolsDirectory({ tools }: ToolsDirectoryProps) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => filterTools(tools, query), [query, tools]);

  return (
    <div className="space-y-8">
      <div className="rounded-lg border border-border bg-card p-4 shadow-panel">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tools, SDKs, APIs, explorers" className="pl-9" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-5">
          <Code2 className="h-6 w-6 text-primary" />
          <h2 className="mt-4 font-semibold">Build</h2>
          <p className="mt-2 text-sm text-muted-foreground">SDKs, transaction builders, APIs, and node access.</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <h2 className="mt-4 font-semibold">Operate</h2>
          <p className="mt-2 text-sm text-muted-foreground">Explorers, indexers, monitoring, and infrastructure surfaces.</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <Wrench className="h-6 w-6 text-primary" />
          <h2 className="mt-4 font-semibold">Extend</h2>
          <p className="mt-2 text-sm text-muted-foreground">Community-maintained tools that can be added through the catalog workflow.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((tool) => (
          <Card key={tool.slug} className="transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-glow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge tone={maturityTone[tool.maturity]}>{tool.maturity}</Badge>
                  <h3 className="mt-3 text-lg font-semibold">{tool.name}</h3>
                </div>
                <a
                  href={tool.website}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-border p-2 text-muted-foreground hover:text-primary"
                  aria-label={`Open ${tool.name}`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-3 min-h-16 text-sm leading-6 text-muted-foreground">{tool.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tool.tags.map((tag) => (
                  <Badge key={tag} tone="muted">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {tool.docsUrl ? (
                  <a href={tool.docsUrl} target="_blank" rel="noreferrer" className="rounded-md border border-border px-3 py-2 text-sm hover:bg-muted">
                    Docs
                  </a>
                ) : null}
                {tool.githubUrl ? (
                  <a href={tool.githubUrl} target="_blank" rel="noreferrer" className="rounded-md border border-border px-3 py-2 text-sm hover:bg-muted">
                    GitHub
                  </a>
                ) : null}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
