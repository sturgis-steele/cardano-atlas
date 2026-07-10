"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Landmark, PieChart as PieChartIcon, UsersRound, Vote } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Badge } from "@/components/ui/badge";
import type { GovernanceProposal } from "@/lib/types";
import { formatCompact } from "@/lib/utils";

type GovernanceDashboardProps = {
  proposals: GovernanceProposal[];
};

const statusTone = {
  draft: "muted",
  active: "green",
  ratified: "blue",
  rejected: "amber",
  expired: "muted"
} as const;

const voteColors = ["#2dd4bf", "#38bdf8", "#94a3b8"];

export function GovernanceDashboard({ proposals }: GovernanceDashboardProps) {
  const [selected, setSelected] = useState<GovernanceProposal>(proposals[0]);

  const voteBreakdown = useMemo(
    () => [
      { name: "Yes", value: selected.yesVotes },
      { name: "No", value: selected.noVotes },
      { name: "Abstain", value: selected.abstainVotes }
    ],
    [selected]
  );

  const proposalBars = useMemo(
    () =>
      proposals.map((proposal) => ({
        name: proposal.title.length > 16 ? `${proposal.title.slice(0, 16)}...` : proposal.title,
        yes: proposal.yesVotes,
        no: proposal.noVotes,
        abstain: proposal.abstainVotes
      })),
    [proposals]
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-5 shadow-panel">
          <Vote className="h-6 w-6 text-primary" />
          <div className="mt-4 text-3xl font-semibold">{proposals.filter((proposal) => proposal.status === "active").length}</div>
          <div className="text-sm text-muted-foreground">Active governance actions</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-5 shadow-panel">
          <UsersRound className="h-6 w-6 text-primary" />
          <div className="mt-4 text-3xl font-semibold">DRep-ready</div>
          <div className="text-sm text-muted-foreground">Directory surface reserved for live DRep API integration.</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-5 shadow-panel">
          <Landmark className="h-6 w-6 text-primary" />
          <div className="mt-4 text-3xl font-semibold">Treasury</div>
          <div className="text-sm text-muted-foreground">Tracks Catalyst and treasury-linked proposals.</div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="rounded-lg border border-border bg-card p-5 shadow-panel">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Proposal vote posture</h2>
              <p className="mt-1 text-sm text-muted-foreground">Seeded proposal model ready for GovTool/on-chain updates.</p>
            </div>
            <PieChartIcon className="h-5 w-5 text-primary" />
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={proposalBars}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.18)" />
                <XAxis dataKey="name" tick={{ fill: "currentColor", fontSize: 12 }} />
                <YAxis tick={{ fill: "currentColor", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8
                  }}
                />
                <Bar dataKey="yes" stackId="a" fill="#2dd4bf" radius={[4, 4, 0, 0]} />
                <Bar dataKey="no" stackId="a" fill="#38bdf8" />
                <Bar dataKey="abstain" stackId="a" fill="#94a3b8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <aside className="rounded-lg border border-border bg-card p-5 shadow-panel">
          <Badge tone={statusTone[selected.status]}>{selected.status}</Badge>
          <h2 className="mt-4 text-2xl font-semibold">{selected.title}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{selected.summary}</p>
          <div className="mt-5 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={voteBreakdown} dataKey="value" innerRadius={58} outerRadius={86} paddingAngle={4}>
                  {voteBreakdown.map((entry, index) => (
                    <Cell key={entry.name} fill={voteColors[index]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => `${value}%`}
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 8
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            {voteBreakdown.map((entry, index) => (
              <div key={entry.name} className="rounded-md bg-muted p-2">
                <div className="font-semibold" style={{ color: voteColors[index] }}>
                  {formatCompact(entry.value)}%
                </div>
                <div className="text-xs text-muted-foreground">{entry.name}</div>
              </div>
            ))}
          </div>
          <a
            href={selected.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-border text-sm font-medium hover:bg-muted"
          >
            Open source
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </aside>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {proposals.map((proposal) => (
          <button
            key={proposal.id}
            type="button"
            onClick={() => setSelected(proposal)}
            className="rounded-lg border border-border bg-card p-4 text-left transition hover:border-primary/60"
          >
            <Badge tone={statusTone[proposal.status]}>{proposal.category}</Badge>
            <h3 className="mt-3 font-semibold">{proposal.title}</h3>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{proposal.summary}</p>
            <span className="mt-3 inline-flex text-sm font-medium text-primary">Inspect</span>
          </button>
        ))}
      </div>
    </div>
  );
}
