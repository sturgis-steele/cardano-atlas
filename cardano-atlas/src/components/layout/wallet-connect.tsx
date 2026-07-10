"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, PlugZap, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

type WalletWindow = Window & {
  cardano?: Record<string, { name?: string; enable?: () => Promise<unknown> }>;
};

export function WalletConnect() {
  const [connected, setConnected] = useState(false);
  const [walletName, setWalletName] = useState<string | null>(null);

  const detectedWallets = useMemo(() => {
    if (typeof window === "undefined") return [];
    const cardano = (window as WalletWindow).cardano;
    return cardano ? Object.keys(cardano).filter((key) => typeof cardano[key]?.enable === "function") : [];
  }, []);

  async function connect() {
    const walletKey = detectedWallets[0];
    const wallet = walletKey ? (window as WalletWindow).cardano?.[walletKey] : undefined;

    if (!wallet?.enable) {
      setWalletName("No CIP-30 wallet detected");
      return;
    }

    await wallet.enable();
    setConnected(true);
    setWalletName(wallet.name ?? walletKey);
  }

  return (
    <Button type="button" variant={connected ? "secondary" : "outline"} onClick={connect} className="min-w-0">
      {connected ? <CheckCircle2 className="h-4 w-4 text-emerald-300" /> : <Wallet className="h-4 w-4" />}
      <span className="hidden sm:inline">{connected ? walletName : "Wallet"}</span>
      {!connected && detectedWallets.length === 0 ? <PlugZap className="h-3.5 w-3.5 text-muted-foreground" /> : null}
    </Button>
  );
}
