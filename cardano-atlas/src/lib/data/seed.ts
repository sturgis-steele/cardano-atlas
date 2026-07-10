import type {
  EcosystemProject,
  EcosystemTool,
  FeedItem,
  GovernanceProposal,
  NetworkSnapshot,
  RoadmapItem
} from "@/lib/types";

const syncedAt = "2026-07-01T12:00:00.000Z";

export const seedProjects: EcosystemProject[] = [
  {
    id: "project-minswap",
    slug: "minswap",
    name: "Minswap",
    summary: "Community-focused decentralized exchange and liquidity hub.",
    description:
      "Minswap is a major Cardano DEX focused on transparent liquidity markets, farming, and community governance.",
    category: "DeFi",
    status: "live",
    website: "https://minswap.org",
    docsUrl: "https://docs.minswap.org",
    xUrl: "https://x.com/MinswapDEX",
    tags: ["dex", "amm", "liquidity", "yield"],
    links: [
      { label: "Website", href: "https://minswap.org", kind: "website" },
      { label: "Docs", href: "https://docs.minswap.org", kind: "docs" }
    ],
    metrics: {
      tvlUsd: 90500000,
      volume24hUsd: 3400000,
      tx24h: 18500,
      activeAddresses24h: 11500,
      watchers: 42500,
      trendScore: 94,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 120, y: 110, cluster: "DeFi", radius: 32 },
    source: "seed",
    updatedAt: syncedAt
  },
  {
    id: "project-indigo",
    slug: "indigo",
    name: "Indigo",
    summary: "Synthetic assets and collateralized positions on Cardano.",
    description:
      "Indigo enables decentralized synthetic assets backed by Cardano-native collateral and risk management.",
    category: "DeFi",
    status: "live",
    website: "https://indigoprotocol.io",
    docsUrl: "https://docs.indigoprotocol.io",
    tags: ["synthetics", "collateral", "defi"],
    links: [
      { label: "Website", href: "https://indigoprotocol.io", kind: "website" },
      { label: "Docs", href: "https://docs.indigoprotocol.io", kind: "docs" }
    ],
    metrics: {
      tvlUsd: 42000000,
      volume24hUsd: 820000,
      tx24h: 4300,
      activeAddresses24h: 2400,
      watchers: 17000,
      trendScore: 88,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 206, y: 172, cluster: "DeFi", radius: 25 },
    source: "seed",
    updatedAt: syncedAt
  },
  {
    id: "project-liqwid",
    slug: "liqwid",
    name: "Liqwid",
    summary: "Lending and borrowing protocol for Cardano assets.",
    description:
      "Liqwid provides algorithmic interest rate markets for Cardano-native assets with governance-controlled parameters.",
    category: "DeFi",
    status: "live",
    website: "https://liqwid.finance",
    docsUrl: "https://docs.liqwid.finance",
    tags: ["lending", "borrowing", "risk"],
    links: [
      { label: "Website", href: "https://liqwid.finance", kind: "website" },
      { label: "Docs", href: "https://docs.liqwid.finance", kind: "docs" }
    ],
    metrics: {
      tvlUsd: 21500000,
      volume24hUsd: 390000,
      tx24h: 2600,
      activeAddresses24h: 1900,
      watchers: 12800,
      trendScore: 81,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 160, y: 232, cluster: "DeFi", radius: 21 },
    source: "seed",
    updatedAt: syncedAt
  },
  {
    id: "project-jpeg-store",
    slug: "jpeg-store",
    name: "JPG Store",
    summary: "NFT marketplace and creator discovery platform.",
    description:
      "JPG Store is a leading marketplace for Cardano NFTs, collections, creator tooling, and community discovery.",
    category: "NFTs",
    status: "live",
    website: "https://jpg.store",
    tags: ["nft", "marketplace", "creators"],
    links: [{ label: "Website", href: "https://jpg.store", kind: "website" }],
    metrics: {
      volume24hUsd: 610000,
      tx24h: 9200,
      activeAddresses24h: 6900,
      watchers: 38000,
      trendScore: 89,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 422, y: 120, cluster: "NFTs", radius: 28 },
    source: "seed",
    updatedAt: syncedAt
  },
  {
    id: "project-nmkr",
    slug: "nmkr",
    name: "NMKR",
    summary: "NFT creation, minting, and tokenization infrastructure.",
    description:
      "NMKR provides minting APIs, tokenization tooling, and creator infrastructure for Cardano-native assets.",
    category: "NFTs",
    status: "live",
    website: "https://www.nmkr.io",
    docsUrl: "https://docs.nmkr.io",
    tags: ["minting", "api", "nft"],
    links: [
      { label: "Website", href: "https://www.nmkr.io", kind: "website" },
      { label: "Docs", href: "https://docs.nmkr.io", kind: "docs" }
    ],
    metrics: {
      tx24h: 4100,
      activeAddresses24h: 2800,
      watchers: 21000,
      trendScore: 76,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 500, y: 210, cluster: "NFTs", radius: 20 },
    source: "seed",
    updatedAt: syncedAt
  },
  {
    id: "project-lace",
    slug: "lace",
    name: "Lace",
    summary: "Light wallet and Web3 gateway from Input Output.",
    description:
      "Lace is a Cardano wallet experience designed for staking, assets, dApps, and future multi-chain workflows.",
    category: "Wallets",
    status: "live",
    website: "https://www.lace.io",
    tags: ["wallet", "staking", "identity"],
    links: [{ label: "Website", href: "https://www.lace.io", kind: "website" }],
    metrics: {
      tx24h: 12500,
      activeAddresses24h: 9800,
      watchers: 33000,
      trendScore: 91,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 660, y: 154, cluster: "Wallets", radius: 30 },
    source: "seed",
    updatedAt: syncedAt
  },
  {
    id: "project-eternl",
    slug: "eternl",
    name: "Eternl",
    summary: "Advanced Cardano wallet for power users and dApp access.",
    description:
      "Eternl offers rich wallet controls for staking, hardware devices, NFTs, dApps, and multi-account workflows.",
    category: "Wallets",
    status: "live",
    website: "https://eternl.io",
    tags: ["wallet", "browser-extension", "dapps"],
    links: [{ label: "Website", href: "https://eternl.io", kind: "website" }],
    metrics: {
      tx24h: 10800,
      activeAddresses24h: 8700,
      watchers: 31500,
      trendScore: 87,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 735, y: 238, cluster: "Wallets", radius: 27 },
    source: "seed",
    updatedAt: syncedAt
  },
  {
    id: "project-hydra",
    slug: "hydra",
    name: "Hydra",
    summary: "Layer 2 scaling protocol family for low-latency Cardano use cases.",
    description:
      "Hydra heads provide isomorphic state channels for fast settlement patterns while inheriting Cardano security assumptions.",
    category: "Infrastructure",
    status: "research",
    website: "https://hydra.family/head-protocol",
    docsUrl: "https://hydra.family/head-protocol/docs",
    githubUrl: "https://github.com/input-output-hk/hydra",
    tags: ["scaling", "layer-2", "research"],
    links: [
      { label: "Docs", href: "https://hydra.family/head-protocol/docs", kind: "docs" },
      { label: "GitHub", href: "https://github.com/input-output-hk/hydra", kind: "github" }
    ],
    metrics: {
      watchers: 24000,
      trendScore: 83,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 318, y: 372, cluster: "Infrastructure", radius: 24 },
    source: "official",
    updatedAt: syncedAt
  },
  {
    id: "project-mithril",
    slug: "mithril",
    name: "Mithril",
    summary: "Stake-based signatures for fast node bootstrapping and data certification.",
    description:
      "Mithril improves Cardano node sync and authenticated snapshots with lightweight stake-based multi-signatures.",
    category: "Infrastructure",
    status: "live",
    website: "https://mithril.network",
    githubUrl: "https://github.com/input-output-hk/mithril",
    tags: ["sync", "signatures", "node"],
    links: [{ label: "GitHub", href: "https://github.com/input-output-hk/mithril", kind: "github" }],
    metrics: {
      watchers: 13500,
      trendScore: 79,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 398, y: 430, cluster: "Infrastructure", radius: 19 },
    source: "official",
    updatedAt: syncedAt
  },
  {
    id: "project-govtool",
    slug: "govtool",
    name: "GovTool",
    summary: "Governance portal for DRep registration, delegation, and actions.",
    description:
      "GovTool helps Cardano users participate in on-chain governance, explore DReps, and follow governance actions.",
    category: "Governance",
    status: "live",
    website: "https://gov.tools",
    tags: ["governance", "drep", "voting"],
    links: [{ label: "Website", href: "https://gov.tools", kind: "governance" }],
    metrics: {
      activeAddresses24h: 4300,
      watchers: 22000,
      trendScore: 86,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 596, y: 420, cluster: "Governance", radius: 25 },
    source: "official",
    updatedAt: syncedAt
  },
  {
    id: "project-catalyst",
    slug: "project-catalyst",
    name: "Project Catalyst",
    summary: "Innovation funding and community grants program.",
    description:
      "Project Catalyst coordinates Cardano community funding rounds, proposals, reviews, and funded development.",
    category: "Governance",
    status: "live",
    website: "https://projectcatalyst.io",
    tags: ["funding", "grants", "community"],
    links: [{ label: "Website", href: "https://projectcatalyst.io", kind: "governance" }],
    metrics: {
      treasuryAda: 1400000000,
      watchers: 46000,
      trendScore: 84,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 672, y: 508, cluster: "Governance", radius: 29 },
    source: "official",
    updatedAt: syncedAt
  },
  {
    id: "project-taptools",
    slug: "taptools",
    name: "TapTools",
    summary: "Analytics, charts, and portfolio intelligence for Cardano assets.",
    description:
      "TapTools provides market data, token charts, portfolio views, and ecosystem analytics for Cardano users.",
    category: "Analytics",
    status: "live",
    website: "https://www.taptools.io",
    tags: ["analytics", "tokens", "portfolio"],
    links: [{ label: "Website", href: "https://www.taptools.io", kind: "website" }],
    metrics: {
      activeAddresses24h: 7400,
      watchers: 26000,
      trendScore: 82,
      source: "seed",
      confidence: "seed",
      lastSyncedAt: syncedAt
    },
    map: { x: 770, y: 362, cluster: "Analytics", radius: 23 },
    source: "seed",
    updatedAt: syncedAt
  }
];

export const seedTools: EcosystemTool[] = [
  {
    id: "tool-blockfrost",
    slug: "blockfrost",
    name: "Blockfrost",
    summary: "Hosted Cardano API for blockchain data, assets, accounts, scripts, and IPFS.",
    category: "Developer Tools",
    website: "https://blockfrost.io",
    docsUrl: "https://blockfrost.dev",
    maturity: "production",
    tags: ["api", "indexer", "data"],
    updatedAt: syncedAt
  },
  {
    id: "tool-koios",
    slug: "koios",
    name: "Koios",
    summary: "Open-source Cardano API layer for chain queries and ecosystem data.",
    category: "Developer Tools",
    website: "https://koios.rest",
    docsUrl: "https://api.koios.rest",
    maturity: "production",
    tags: ["api", "open-source", "chain-data"],
    updatedAt: syncedAt
  },
  {
    id: "tool-ogmios",
    slug: "ogmios",
    name: "Ogmios",
    summary: "Lightweight bridge interface for Cardano node clients.",
    category: "Developer Tools",
    website: "https://ogmios.dev",
    githubUrl: "https://github.com/CardanoSolutions/ogmios",
    maturity: "production",
    tags: ["node", "websocket", "protocol"],
    updatedAt: syncedAt
  },
  {
    id: "tool-mesh",
    slug: "mesh",
    name: "Mesh",
    summary: "TypeScript SDK and component library for Cardano dApp development.",
    category: "Developer Tools",
    website: "https://meshjs.dev",
    docsUrl: "https://meshjs.dev",
    githubUrl: "https://github.com/MeshJS/mesh",
    maturity: "production",
    tags: ["typescript", "sdk", "components"],
    updatedAt: syncedAt
  },
  {
    id: "tool-lucid",
    slug: "lucid",
    name: "Lucid",
    summary: "Lightweight Cardano transaction building library.",
    category: "Developer Tools",
    website: "https://lucid.spacebudz.io",
    githubUrl: "https://github.com/spacebudz/lucid",
    maturity: "production",
    tags: ["typescript", "transactions", "wallet"],
    updatedAt: syncedAt
  },
  {
    id: "tool-cardanoscan",
    slug: "cardanoscan",
    name: "Cardanoscan",
    summary: "Cardano explorer for blocks, transactions, pools, assets, and governance.",
    category: "Analytics",
    website: "https://cardanoscan.io",
    maturity: "production",
    tags: ["explorer", "analytics", "staking"],
    updatedAt: syncedAt
  }
];

export const seedRoadmap: RoadmapItem[] = [
  {
    id: "roadmap-byron",
    era: "Byron",
    title: "Foundation and federated launch",
    summary: "Initial Cardano mainnet release, wallet foundation, and federated operation.",
    status: "complete",
    startsAt: "2017-09-01",
    targetAt: "2020-07-29",
    impact: "Established the base ledger, ADA distribution, and early wallet infrastructure.",
    links: [{ label: "Roadmap", href: "https://roadmap.cardano.org/en/byron/", kind: "docs" }],
    updatedAt: syncedAt
  },
  {
    id: "roadmap-shelley",
    era: "Shelley",
    title: "Decentralized staking",
    summary: "Stake pools, delegation, incentives, and community block production.",
    status: "complete",
    startsAt: "2020-07-29",
    targetAt: "2021-03-31",
    impact: "Moved Cardano toward community-operated consensus and staking participation.",
    links: [{ label: "Roadmap", href: "https://roadmap.cardano.org/en/shelley/", kind: "docs" }],
    updatedAt: syncedAt
  },
  {
    id: "roadmap-goguen",
    era: "Goguen",
    title: "Smart contracts and native assets",
    summary: "Mary and Alonzo era capabilities for tokens, Plutus scripts, and dApps.",
    status: "complete",
    startsAt: "2021-03-01",
    targetAt: "2021-09-12",
    impact: "Unlocked Cardano-native assets, DeFi, NFTs, and programmable applications.",
    links: [{ label: "Roadmap", href: "https://roadmap.cardano.org/en/goguen/", kind: "docs" }],
    updatedAt: syncedAt
  },
  {
    id: "roadmap-basho",
    era: "Basho",
    title: "Scaling and performance",
    summary: "Throughput, node efficiency, Hydra, Mithril, and network optimizations.",
    status: "active",
    startsAt: "2022-01-01",
    impact: "Improves capacity for high-volume dApps, data availability, and smoother node operations.",
    links: [{ label: "Roadmap", href: "https://roadmap.cardano.org/en/basho/", kind: "docs" }],
    updatedAt: syncedAt
  },
  {
    id: "roadmap-voltaire",
    era: "Voltaire",
    title: "On-chain governance",
    summary: "DReps, governance actions, constitutional processes, and treasury controls.",
    status: "active",
    startsAt: "2024-01-01",
    impact: "Hands protocol stewardship to Cardano's governance institutions and ADA holders.",
    links: [{ label: "GovTool", href: "https://gov.tools", kind: "governance" }],
    updatedAt: syncedAt
  },
  {
    id: "roadmap-leios",
    era: "Basho",
    title: "Input Endorsers and Leios research",
    summary: "Research track exploring higher throughput consensus designs.",
    status: "research",
    impact: "Potentially expands Cardano throughput while preserving rigorous security analysis.",
    links: [{ label: "Roadmap", href: "https://roadmap.cardano.org/en/basho/", kind: "docs" }],
    updatedAt: syncedAt
  }
];

export const seedGovernance: GovernanceProposal[] = [
  {
    id: "gov-constitution",
    externalId: "info-constitution-track",
    title: "Constitutional governance readiness",
    summary: "Track readiness around constitutional committees, DRep participation, and governance tooling.",
    status: "active",
    category: "Constitution",
    yesVotes: 68,
    noVotes: 11,
    abstainVotes: 21,
    sourceUrl: "https://gov.tools",
    closesAt: "2026-08-15T00:00:00.000Z",
    updatedAt: syncedAt
  },
  {
    id: "gov-parameters",
    externalId: "parameter-scaling-review",
    title: "Protocol parameter review",
    summary: "Community review of parameter changes related to scaling and transaction cost ergonomics.",
    status: "draft",
    category: "Parameter Change",
    yesVotes: 0,
    noVotes: 0,
    abstainVotes: 0,
    sourceUrl: "https://gov.tools",
    updatedAt: syncedAt
  },
  {
    id: "gov-catalyst",
    externalId: "treasury-catalyst-cycle",
    title: "Catalyst treasury funding cycle",
    summary: "Treasury-linked innovation funding cycle with community proposal review and accountability tracking.",
    status: "active",
    category: "Treasury",
    yesVotes: 59,
    noVotes: 24,
    abstainVotes: 17,
    sourceUrl: "https://projectcatalyst.io",
    closesAt: "2026-09-01T00:00:00.000Z",
    updatedAt: syncedAt
  }
];

export const seedNetworkSnapshot: NetworkSnapshot = {
  epoch: 560,
  blockHeight: 11_240_000,
  slot: 134_000_000,
  transactions24h: 86_000,
  activeAddresses24h: 48_000,
  activeStakeAda: 22_900_000_000,
  treasuryAda: 1_400_000_000,
  source: "seed",
  confidence: "seed",
  lastSyncedAt: syncedAt
};

export const seedFeed: FeedItem[] = [
  {
    id: "feed-map",
    kind: "metric",
    title: "Ecosystem map refreshed",
    summary: "Project clusters, tool nodes, and seeded activity scores are available locally.",
    href: "/ecosystem",
    timestamp: syncedAt
  },
  {
    id: "feed-voltaire",
    kind: "roadmap",
    title: "Voltaire governance tracking enabled",
    summary: "Governance actions and DRep readiness are now surfaced in the hub.",
    href: "/governance",
    timestamp: syncedAt
  },
  {
    id: "feed-submissions",
    kind: "project",
    title: "Project submission queue ready",
    summary: "Community projects can be submitted to a moderated intake endpoint.",
    href: "/explore",
    timestamp: syncedAt
  }
];
