"use client";

import { useMemo, useState } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  Edge,
  MiniMap,
  Node,
  ReactFlow,
  useEdgesState,
  useNodesState
} from "@xyflow/react";
import { ExternalLink, Filter, Layers3, RadioTower, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { EcosystemProject, EcosystemTool, ProjectCategory } from "@/lib/types";
import { cn, formatCompact, formatUsd } from "@/lib/utils";

type EcosystemMapProps = {
  projects: EcosystemProject[];
  tools: EcosystemTool[];
};

const categoryColors: Record<ProjectCategory, string> = {
  DeFi: "#2dd4bf",
  NFTs: "#38bdf8",
  Infrastructure: "#60a5fa",
  Identity: "#34d399",
  Governance: "#a7f3d0",
  Wallets: "#22d3ee",
  Analytics: "#93c5fd",
  Gaming: "#4ade80",
  Education: "#67e8f9",
  "Developer Tools": "#5eead4"
};

const categories = Object.keys(categoryColors) as ProjectCategory[];

function createProjectNode(project: EcosystemProject, heat: boolean): Node {
  const color = categoryColors[project.category];
  const size = heat ? Math.max(72, Math.min(142, project.map.radius * 3.2)) : 84;

  return {
    id: project.slug,
    position: { x: project.map.x, y: project.map.y },
    data: {
      label: (
        <div className="text-center">
          <div className="font-semibold">{project.name}</div>
          <div className="text-[10px] opacity-80">{project.category}</div>
        </div>
      ),
      item: project,
      kind: "project"
    },
    style: {
      width: size,
      minHeight: size,
      display: "grid",
      placeItems: "center",
      borderRadius: 999,
      border: `1px solid ${color}`,
      background: `linear-gradient(145deg, ${color}2E, rgba(8, 18, 36, 0.92))`,
      color: "white",
      boxShadow: `0 0 ${Math.round(size / 2)}px ${color}40`,
      fontSize: 12
    }
  };
}

function createToolNode(tool: EcosystemTool, index: number): Node {
  const angle = index * 54 * (Math.PI / 180);
  const radius = 245;

  return {
    id: `tool-${tool.slug}`,
    position: { x: 420 + Math.cos(angle) * radius, y: 300 + Math.sin(angle) * radius },
    data: {
      label: (
        <div className="text-center">
          <div className="font-semibold">{tool.name}</div>
          <div className="text-[10px] opacity-80">Tool</div>
        </div>
      ),
      item: tool,
      kind: "tool"
    },
    style: {
      width: 74,
      minHeight: 74,
      display: "grid",
      placeItems: "center",
      borderRadius: 999,
      border: "1px solid rgba(125, 211, 252, 0.92)",
      background: "linear-gradient(145deg, rgba(14, 165, 233, 0.28), rgba(8, 18, 36, 0.92))",
      color: "white",
      boxShadow: "0 0 34px rgba(14, 165, 233, 0.26)",
      fontSize: 12
    }
  };
}

function createEdges(nodes: Node[]): Edge[] {
  return nodes
    .filter((node) => node.id !== "cardano-core")
    .map((node) => ({
      id: `edge-${node.id}`,
      source: "cardano-core",
      target: node.id,
      animated: true,
      style: {
        stroke: "rgba(45, 212, 191, 0.42)",
        strokeWidth: 1.5
      }
    }));
}

export function EcosystemMap({ projects, tools }: EcosystemMapProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
  const [showProjects, setShowProjects] = useState(true);
  const [showTools, setShowTools] = useState(true);
  const [heat, setHeat] = useState(true);
  const [selected, setSelected] = useState<EcosystemProject | EcosystemTool | null>(projects[0] ?? null);

  const graph = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    const projectNodes = showProjects
      ? projects
          .filter((project) => selectedCategory === "All" || project.category === selectedCategory)
          .filter((project) =>
            normalizedQuery
              ? [project.name, project.summary, project.category, ...project.tags]
                  .join(" ")
                  .toLowerCase()
                  .includes(normalizedQuery)
              : true
          )
          .map((project) => createProjectNode(project, heat))
      : [];

    const toolNodes = showTools
      ? tools
          .filter((tool) =>
            normalizedQuery
              ? [tool.name, tool.summary, tool.category, ...tool.tags].join(" ").toLowerCase().includes(normalizedQuery)
              : true
          )
          .map(createToolNode)
      : [];

    const coreNode: Node = {
      id: "cardano-core",
      position: { x: 410, y: 292 },
      data: {
        label: (
          <div className="text-center">
            <div className="text-sm font-semibold">Cardano</div>
            <div className="text-[10px] opacity-80">Settlement Layer</div>
          </div>
        ),
        kind: "core"
      },
      style: {
        width: 118,
        minHeight: 118,
        display: "grid",
        placeItems: "center",
        borderRadius: 999,
        border: "1px solid rgba(45, 212, 191, 0.96)",
        background: "radial-gradient(circle, rgba(45, 212, 191, 0.3), rgba(6, 17, 31, 0.98))",
        color: "white",
        boxShadow: "0 0 80px rgba(45, 212, 191, 0.35)",
        fontSize: 13
      }
    };

    const nodes = [coreNode, ...projectNodes, ...toolNodes];
    return {
      nodes,
      edges: createEdges(nodes)
    };
  }, [heat, projects, query, selectedCategory, showProjects, showTools, tools]);

  const [, , onNodesChange] = useNodesState(graph.nodes);
  const [, , onEdgesChange] = useEdgesState(graph.edges);

  const visibleNodes = graph.nodes;
  const visibleEdges = graph.edges;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-h-[680px] overflow-hidden rounded-lg border border-border bg-[rgb(4,12,24)] shadow-panel">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-slate-950/80 p-3">
          <div className="relative min-w-56 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter nodes"
              className="border-white/10 bg-white/8 pl-9 text-white placeholder:text-slate-400"
            />
          </div>
          <Button type="button" variant={showProjects ? "primary" : "outline"} onClick={() => setShowProjects((v) => !v)}>
            <Layers3 className="h-4 w-4" />
            Projects
          </Button>
          <Button type="button" variant={showTools ? "primary" : "outline"} onClick={() => setShowTools((v) => !v)}>
            <Filter className="h-4 w-4" />
            Tools
          </Button>
          <Button type="button" variant={heat ? "primary" : "outline"} onClick={() => setHeat((v) => !v)}>
            <RadioTower className="h-4 w-4" />
            Heat
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-white/10 bg-slate-950/70 p-3">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "rounded-full border px-3 py-1 text-xs transition",
              selectedCategory === "All"
                ? "border-teal-300 bg-teal-300/15 text-teal-100"
                : "border-white/10 text-slate-300 hover:bg-white/10"
            )}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs transition",
                selectedCategory === category
                  ? "border-teal-300 bg-teal-300/15 text-teal-100"
                  : "border-white/10 text-slate-300 hover:bg-white/10"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="h-[560px]">
          <ReactFlow
            nodes={visibleNodes}
            edges={visibleEdges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_, node) => {
              if (node.data?.kind === "project" || node.data?.kind === "tool") {
                setSelected(node.data.item as EcosystemProject | EcosystemTool);
              }
            }}
            fitView
            minZoom={0.35}
            maxZoom={1.7}
          >
            <Background variant={BackgroundVariant.Dots} color="rgba(125, 211, 252, 0.22)" gap={24} />
            <Controls />
            <MiniMap
              pannable
              zoomable
              nodeColor={(node) => {
                const item = node.data?.item as EcosystemProject | undefined;
                return item?.category ? categoryColors[item.category] : "#2dd4bf";
              }}
              maskColor="rgba(2, 6, 23, 0.72)"
            />
          </ReactFlow>
        </div>
      </div>

      <aside className="rounded-lg border border-border bg-card p-5 shadow-panel">
        {selected ? (
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge tone={"metrics" in selected ? "green" : "blue"}>
                  {"metrics" in selected ? selected.category : "Tool"}
                </Badge>
                <h2 className="mt-4 text-2xl font-semibold">{selected.name}</h2>
              </div>
              <a
                href={selected.website}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-border p-2 text-muted-foreground hover:text-primary"
                aria-label={`Open ${selected.name}`}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{selected.summary}</p>

            {"metrics" in selected ? (
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-md bg-muted p-3">
                  <div className="text-lg font-semibold">{formatUsd(selected.metrics.tvlUsd)}</div>
                  <div className="text-xs text-muted-foreground">TVL</div>
                </div>
                <div className="rounded-md bg-muted p-3">
                  <div className="text-lg font-semibold">{formatCompact(selected.metrics.tx24h)}</div>
                  <div className="text-xs text-muted-foreground">Tx 24h</div>
                </div>
                <div className="rounded-md bg-muted p-3">
                  <div className="text-lg font-semibold">{formatCompact(selected.metrics.activeAddresses24h)}</div>
                  <div className="text-xs text-muted-foreground">Active users</div>
                </div>
                <div className="rounded-md bg-muted p-3">
                  <div className="text-lg font-semibold">{selected.metrics.trendScore}</div>
                  <div className="text-xs text-muted-foreground">Trend</div>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-md bg-muted p-3 text-sm text-muted-foreground">
                Maturity: <span className="font-medium text-foreground">{selected.maturity}</span>
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {selected.tags.map((tag) => (
                <Badge key={tag} tone="muted">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-sm text-muted-foreground">Select a node to inspect project details.</div>
        )}
      </aside>
    </div>
  );
}
