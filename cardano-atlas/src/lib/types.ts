export type ProjectCategory =
  | "DeFi"
  | "NFTs"
  | "Infrastructure"
  | "Identity"
  | "Governance"
  | "Wallets"
  | "Analytics"
  | "Gaming"
  | "Education"
  | "Developer Tools";

export type ProjectStatus = "live" | "beta" | "research" | "paused" | "archived";
export type MetricSource = "seed" | "blockfrost" | "koios" | "official" | "community";
export type MetricConfidence = "live" | "cached" | "seed";

export type ProjectLink = {
  label: string;
  href: string;
  kind: "website" | "docs" | "github" | "social" | "explorer" | "governance";
};

export type ProjectMetricSet = {
  tvlUsd?: number;
  volume24hUsd?: number;
  tx24h?: number;
  activeAddresses24h?: number;
  treasuryAda?: number;
  watchers?: number;
  trendScore: number;
  source: MetricSource;
  confidence: MetricConfidence;
  lastSyncedAt: string;
};

export type EcosystemProject = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  website: string;
  docsUrl?: string;
  githubUrl?: string;
  xUrl?: string;
  logoUrl?: string;
  launchedAt?: string;
  tags: string[];
  links: ProjectLink[];
  metrics: ProjectMetricSet;
  map: {
    x: number;
    y: number;
    cluster: ProjectCategory;
    radius: number;
  };
  source: "official" | "community" | "seed";
  updatedAt: string;
};

export type EcosystemTool = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  category: ProjectCategory;
  website: string;
  docsUrl?: string;
  githubUrl?: string;
  maturity: "production" | "beta" | "experimental";
  tags: string[];
  updatedAt: string;
};

export type RoadmapStatus = "complete" | "active" | "upcoming" | "research";

export type RoadmapItem = {
  id: string;
  era: "Byron" | "Shelley" | "Goguen" | "Basho" | "Voltaire";
  title: string;
  summary: string;
  status: RoadmapStatus;
  startsAt?: string;
  targetAt?: string;
  impact: string;
  links: ProjectLink[];
  updatedAt: string;
};

export type GovernanceProposal = {
  id: string;
  externalId: string;
  title: string;
  summary: string;
  status: "draft" | "active" | "ratified" | "rejected" | "expired";
  category: "Info Action" | "Parameter Change" | "Treasury" | "Constitution" | "DRep";
  yesVotes: number;
  noVotes: number;
  abstainVotes: number;
  closesAt?: string;
  sourceUrl: string;
  updatedAt: string;
};

export type NetworkSnapshot = {
  adaPriceUsd?: number;
  epoch?: number;
  blockHeight?: number;
  slot?: number;
  transactions24h?: number;
  activeStakeAda?: number;
  activeAddresses24h?: number;
  treasuryAda?: number;
  source: MetricSource;
  confidence: MetricConfidence;
  lastSyncedAt: string;
};

export type EcosystemStats = {
  totalProjects: number;
  liveProjects: number;
  totalTools: number;
  totalTvlUsd: number;
  transactions24h: number;
  activeAddresses24h: number;
  governanceActions: number;
  source: MetricSource;
  confidence: MetricConfidence;
  lastSyncedAt: string;
};

export type FeedItem = {
  id: string;
  kind: "project" | "roadmap" | "governance" | "metric" | "tool";
  title: string;
  summary: string;
  href: string;
  timestamp: string;
};

export type ProjectSubmissionInput = {
  name: string;
  website: string;
  category: ProjectCategory;
  summary: string;
  description?: string;
  walletAddress?: string;
  walletSignature?: string;
  contactEmail?: string;
};

export type ApiEnvelope<T> = {
  data: T;
  meta: {
    generatedAt: string;
    cacheTtlSeconds: number;
    source: MetricSource | "mixed";
    confidence: MetricConfidence;
  };
};
