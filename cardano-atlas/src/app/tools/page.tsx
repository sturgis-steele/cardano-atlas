import { ToolsDirectory } from "@/components/tools/tools-directory";
import { SectionHeading } from "@/components/ui/section-heading";
import { listTools } from "@/lib/data/repository";

export const metadata = {
  title: "Tools"
};

export default async function ToolsPage() {
  const tools = await listTools();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Tools"
        title="Developer and user tooling for building on Cardano."
        description="APIs, SDKs, explorers, wallets, and operational surfaces collected into one discoverable directory."
      />
      <div className="mt-8">
        <ToolsDirectory tools={tools} />
      </div>
    </div>
  );
}
