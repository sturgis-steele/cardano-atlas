import { config } from "@/lib/config";
import { fetchJson } from "@/lib/integrations/http";
import type { NetworkSnapshot } from "@/lib/types";
import { stableNow } from "@/lib/utils";

type KoiosTip = {
  hash: string;
  epoch_no: number;
  abs_slot: number;
  block_no: number;
};

type KoiosTotals = {
  epoch_no?: number;
  circulation?: string;
  treasury?: string;
  reward?: string;
  supply?: string;
  reserves?: string;
};

export async function getKoiosSnapshot(): Promise<NetworkSnapshot | null> {
  try {
    const [tips, totals] = await Promise.all([
      fetchJson<KoiosTip[]>(`${config.koios.apiUrl}/tip`),
      fetchJson<KoiosTotals[]>(`${config.koios.apiUrl}/totals`)
    ]);

    const tip = tips[0];
    const total = totals[0];
    if (!tip) return null;

    return {
      epoch: tip.epoch_no,
      blockHeight: tip.block_no,
      slot: tip.abs_slot,
      treasuryAda: total?.treasury ? Number(total.treasury) / 1_000_000 : undefined,
      source: "koios",
      confidence: "live",
      lastSyncedAt: stableNow()
    };
  } catch (error) {
    console.warn("Koios snapshot unavailable", error);
    return null;
  }
}
