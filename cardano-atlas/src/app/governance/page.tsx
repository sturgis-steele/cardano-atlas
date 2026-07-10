import { GovernanceDashboard } from "@/components/governance/governance-dashboard";
import { SectionHeading } from "@/components/ui/section-heading";
import { listGovernance } from "@/lib/data/repository";

export const metadata = {
  title: "Governance"
};

export default async function GovernancePage() {
  const proposals = await listGovernance();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Governance"
        title="Follow proposals, DRep readiness, treasury signals, and voting posture."
        description="A governance cockpit for on-chain actions, Catalyst-linked funding, and participation pathways. Live GovTool and DRep ingestion slots are built into the data layer."
      />
      <div className="mt-8">
        <GovernanceDashboard proposals={proposals} />
      </div>
    </div>
  );
}
