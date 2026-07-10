"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RefreshButton() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  async function refresh() {
    setState("loading");
    await fetch("/api/refresh", { method: "POST" });
    setState("done");
    setTimeout(() => setState("idle"), 2200);
  }

  return (
    <Button type="button" variant="outline" onClick={refresh} disabled={state === "loading"}>
      <RotateCw className={state === "loading" ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
      {state === "done" ? "Refreshed" : "Refresh"}
    </Button>
  );
}
