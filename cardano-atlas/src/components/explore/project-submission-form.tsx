"use client";

import { FormEvent, useState } from "react";
import { SendHorizonal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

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
];

export function ProjectSubmissionForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      setStatus("success");
      setMessage("Submission received for moderation.");
      event.currentTarget.reset();
    } else {
      const body = await response.json().catch(() => null);
      setStatus("error");
      setMessage(body?.error ?? "Submission failed.");
    }
  }

  return (
    <section className="rounded-lg border border-border bg-card p-5 shadow-panel">
      <div className="mb-5">
        <h2 className="text-xl font-semibold">Submit or claim a project</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Intake is moderated by default. Wallet-signed claims can be enforced with `WALLET_SIGNATURE_REQUIRED=true`.
        </p>
      </div>
      <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
        <Input name="name" placeholder="Project name" required minLength={2} />
        <Input name="website" placeholder="https://project.example" type="url" required />
        <Select name="category" required defaultValue="DeFi">
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Select>
        <Input name="contactEmail" placeholder="Contact email (optional)" type="email" />
        <textarea
          name="summary"
          required
          minLength={20}
          maxLength={220}
          placeholder="Short summary for the directory"
          className="min-h-24 rounded-md border border-input bg-background/70 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30 md:col-span-2"
        />
        <textarea
          name="description"
          maxLength={1500}
          placeholder="Longer description, update request, or claim details"
          className="min-h-28 rounded-md border border-input bg-background/70 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30 md:col-span-2"
        />
        <Input name="walletAddress" placeholder="Wallet address for claims (optional)" />
        <Input name="walletSignature" placeholder="Wallet signature placeholder (optional)" />
        <div className="flex items-center gap-3 md:col-span-2">
          <Button type="submit" disabled={status === "loading"}>
            <SendHorizonal className="h-4 w-4" />
            {status === "loading" ? "Submitting" : "Submit for review"}
          </Button>
          {message ? (
            <span className={status === "error" ? "text-sm text-red-400" : "text-sm text-emerald-400"}>{message}</span>
          ) : null}
        </div>
      </form>
    </section>
  );
}
