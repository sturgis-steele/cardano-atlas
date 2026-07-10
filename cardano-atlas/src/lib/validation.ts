import { z } from "zod";

const categories = [
  "DeFi",
  "NFTs",
  "Infrastructure",
  "Identity",
  "Governance",
  "Wallets",
  "Analytics",
  "Gaming",
  "Education",
  "Developer Tools"
] as const;

export const projectSubmissionSchema = z.object({
  name: z.string().min(2).max(80),
  website: z.string().url(),
  category: z.enum(categories),
  summary: z.string().min(20).max(220),
  description: z.string().max(1500).optional(),
  walletAddress: z.string().min(20).max(220).optional(),
  walletSignature: z.string().min(20).max(2000).optional(),
  contactEmail: z.string().email().optional()
});

export const projectQuerySchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  status: z.string().optional(),
  tag: z.string().optional(),
  sort: z.enum(["trending", "name", "tvl", "activity", "newest"]).optional()
});
