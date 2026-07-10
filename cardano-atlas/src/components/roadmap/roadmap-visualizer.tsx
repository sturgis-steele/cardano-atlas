"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Beaker, CheckCircle2, CircleDashed, RadioTower } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { RoadmapItem, RoadmapStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

type RoadmapVisualizerProps = {
  items: RoadmapItem[];
};

const eraOrder = ["Byron", "Shelley", "Goguen", "Basho", "Voltaire"];

const statusTone: Record<RoadmapStatus, "green" | "blue" | "amber" | "muted"> = {
  complete: "green",
  active: "blue",
  upcoming: "amber",
  research: "muted"
};

const statusIcon = {
  complete: CheckCircle2,
  active: RadioTower,
  upcoming: CircleDashed,
  research: Beaker
};

export function RoadmapVisualizer({ items }: RoadmapVisualizerProps) {
  const [era, setEra] = useState<string>("All");
  const [selected, setSelected] = useState<RoadmapItem>(items.find((item) => item.status === "active") ?? items[0]);

  const filtered = useMemo(() => {
    if (era === "All") return items;
    return items.filter((item) => item.era === era);
  }, [era, items]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {["All", ...eraOrder].map((item) => (
          <Button
            key={item}
            type="button"
            variant={era === item ? "primary" : "outline"}
            onClick={() => setEra(item)}
          >
            {item}
          </Button>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-card p-5 shadow-panel">
        <div className="grid gap-3 md:grid-cols-5">
          {eraOrder.map((item, index) => {
            const eraItems = items.filter((roadmap) => roadmap.era === item);
            const active = eraItems.some((roadmap) => roadmap.status === "active" || roadmap.status === "research");
            return (
              <button
                key={item}
                type="button"
                onClick={() => setEra(item)}
                className={cn(
                  "relative min-h-28 rounded-md border p-4 text-left transition hover:border-primary/60",
                  active ? "border-primary/45 bg-primary/8" : "border-border bg-muted/50"
                )}
              >
                <div className="text-sm font-semibold">{item}</div>
                <div className="mt-2 text-xs leading-5 text-muted-foreground">
                  {eraItems.map((roadmap) => roadmap.title).join(" · ")}
                </div>
                <div
                  className={cn(
                    "absolute bottom-0 left-0 h-1 rounded-b-md bg-primary",
                    index < 3 ? "w-full" : active ? "w-2/3" : "w-1/4"
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="relative space-y-4">
          <div className="absolute left-5 top-0 h-full w-px bg-border" aria-hidden />
          {filtered.map((item) => {
            const Icon = statusIcon[item.status];
            const isSelected = selected.id === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={cn(
                  "relative flex w-full gap-4 rounded-lg border bg-card p-4 text-left transition hover:border-primary/60",
                  isSelected ? "border-primary shadow-glow" : "border-border"
                )}
              >
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-2">
                    <Badge tone={statusTone[item.status]}>{item.status}</Badge>
                    <span className="text-xs text-muted-foreground">{item.era}</span>
                  </span>
                  <span className="mt-3 block text-lg font-semibold">{item.title}</span>
                  <span className="mt-2 block text-sm leading-6 text-muted-foreground">{item.summary}</span>
                </span>
              </button>
            );
          })}
        </div>

        <aside className="rounded-lg border border-border bg-card p-5 shadow-panel">
          <Badge tone={statusTone[selected.status]}>{selected.era}</Badge>
          <h2 className="mt-4 text-2xl font-semibold">{selected.title}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{selected.impact}</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-md bg-muted p-3">
              <dt className="text-xs text-muted-foreground">Started</dt>
              <dd className="mt-1 font-medium">{selected.startsAt ?? "Research track"}</dd>
            </div>
            <div className="rounded-md bg-muted p-3">
              <dt className="text-xs text-muted-foreground">Target</dt>
              <dd className="mt-1 font-medium">{selected.targetAt ?? "Rolling"}</dd>
            </div>
          </dl>
          <div className="mt-5 space-y-2">
            {selected.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm hover:bg-muted"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
