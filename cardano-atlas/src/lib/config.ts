export const config = {
  blockfrost: {
    projectId: process.env.BLOCKFROST_PROJECT_ID ?? "",
    apiUrl: process.env.BLOCKFROST_API_URL ?? "https://cardano-mainnet.blockfrost.io/api/v0"
  },
  koios: {
    apiUrl: process.env.KOIOS_API_URL ?? "https://api.koios.rest/api/v1"
  },
  official: {
    roadmapUrl: process.env.ROADMAP_SOURCE_URL ?? "https://roadmap.cardano.org/en/",
    catalystUrl: process.env.CATALYST_SOURCE_URL ?? "https://projectcatalyst.io/",
    governanceUrl: process.env.GOVERNANCE_SOURCE_URL ?? "https://gov.tools/"
  },
  databaseUrl: process.env.DATABASE_URL ?? "",
  appOrigin: process.env.APP_ORIGIN ?? "http://localhost:3000",
  submissionRateLimitPerMinute: Number(process.env.SUBMISSION_RATE_LIMIT_PER_MINUTE ?? "12"),
  walletSignatureRequired: process.env.WALLET_SIGNATURE_REQUIRED === "true",
  cache: {
    liveMetricsSeconds: 5 * 60,
    catalogSeconds: 30 * 60,
    governanceSeconds: 15 * 60,
    roadmapSeconds: 60 * 60
  }
};
