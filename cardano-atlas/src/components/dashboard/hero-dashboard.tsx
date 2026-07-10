"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Activity, DatabaseZap, Gauge, RadioTower } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshButton } from "@/components/dashboard/refresh-button";
import { assetPaths } from "@/lib/assets";
import type { EcosystemStats, NetworkSnapshot } from "@/lib/types";
import { formatCompact, formatUsd } from "@/lib/utils";

type HeroDashboardProps = {
  stats: EcosystemStats;
  network: NetworkSnapshot;
};

const statItems = [
  { key: "totalProjects", label: "Projects", icon: DatabaseZap },
  { key: "totalTvlUsd", label: "Tracked TVL", icon: Gauge },
  { key: "transactions24h", label: "Tx 24h", icon: Activity },
  { key: "governanceActions", label: "Gov actions", icon: RadioTower }
] as const;

export function HeroDashboard({ stats, network }: HeroDashboardProps) {
  const values = {
    totalProjects: formatCompact(stats.totalProjects),
    totalTvlUsd: formatUsd(stats.totalTvlUsd),
    transactions24h: formatCompact(stats.transactions24h),
    governanceActions: formatCompact(stats.governanceActions)
  };

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <Image
          src={assetPaths.heroBackground}
          alt=""
          fill
          priority
          className="object-cover opacity-55 dark:opacity-62"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/82 to-background/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/20" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl content-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_0.82fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <Badge tone={stats.confidence === "live" ? "green" : "amber"}>
            {stats.confidence === "live" ? "Live data connected" : "Seeded data, API-ready"}
          </Badge>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.96] text-foreground md:text-7xl">
            Cardano Atlas
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            One elegant operating surface for Cardano discovery: ecosystem mapping, live network context, protocol
            roadmap, governance signals, project intelligence, and tool discovery.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button className="group" type="button" onClick={() => (window.location.href = "/ecosystem")}>
              Open ecosystem map
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Button>
            <Link
              href="/explore"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-card/70 px-4 text-sm font-medium transition hover:bg-muted"
            >
              Explore projects
            </Link>
            <RefreshButton />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span>Epoch {network.epoch ?? "—"}</span>
            <span>Block {formatCompact(network.blockHeight)}</span>
            <span>Source: {stats.source}</span>
            <span>Updated {new Date(stats.lastSyncedAt).toLocaleString()}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.12 }}
          className="grid content-end gap-3 lg:pt-36"
        >
          <div className="glass-panel rounded-lg p-4">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase text-muted-foreground">Live ecosystem telemetry</p>
                <h2 className="mt-1 text-lg font-semibold">Network and project signals</h2>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.9)]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {statItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.key} className="rounded-md border border-border bg-background/58 p-4">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-primary/12 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-2xl font-semibold">{values[item.key]}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{item.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
