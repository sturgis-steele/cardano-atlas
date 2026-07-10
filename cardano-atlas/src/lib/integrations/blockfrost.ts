import { config } from "@/lib/config";
import { fetchJson } from "@/lib/integrations/http";
import type { NetworkSnapshot } from "@/lib/types";
import { stableNow } from "@/lib/utils";

type BlockfrostLatestEpoch = {
  epoch: number;
  start_time?: number;
  end_time?: number;
  first_block_time?: number;
  last_block_time?: number;
  block_count?: number;
  tx_count?: number;
  output?: string;
  fees?: string;
  active_stake?: string;
};

type BlockfrostLatestBlock = {
  height?: number;
  slot?: number;
  time?: number;
  tx_count?: number;
};

type BlockfrostNetwork = {
  stake?: {
    active?: string;
    live?: string;
  };
  supply?: {
    max?: string;
    total?: string;
    circulating?: string;
    locked?: string;
    treasury?: string;
  };
};

function lovelaceToAda(value?: string) {
  if (!value) return undefined;
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric / 1_000_000 : undefined;
}

export async function getBlockfrostSnapshot(): Promise<NetworkSnapshot | null> {
  if (!config.blockfrost.projectId) {
    return null;
  }

  const headers = {
    project_id: config.blockfrost.projectId
  };

  try {
    const [latestEpoch, latestBlock, network] = await Promise.all([
      fetchJson<BlockfrostLatestEpoch>(`${config.blockfrost.apiUrl}/epochs/latest`, { headers }),
      fetchJson<BlockfrostLatestBlock>(`${config.blockfrost.apiUrl}/blocks/latest`, { headers }),
      fetchJson<BlockfrostNetwork>(`${config.blockfrost.apiUrl}/network`, { headers })
    ]);

    return {
      epoch: latestEpoch.epoch,
      blockHeight: latestBlock.height,
      slot: latestBlock.slot,
      transactions24h: latestEpoch.tx_count,
      activeStakeAda: lovelaceToAda(network.stake?.active),
      treasuryAda: lovelaceToAda(network.supply?.treasury),
      source: "blockfrost",
      confidence: "live",
      lastSyncedAt: stableNow()
    };
  } catch (error) {
    console.warn("Blockfrost snapshot unavailable", error);
    return null;
  }
}
