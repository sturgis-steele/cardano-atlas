import { EcosystemMap } from "@/components/ecosystem/ecosystem-map";
import { SectionHeading } from "@/components/ui/section-heading";
import { listProjects, listTools } from "@/lib/data/repository";

export const metadata = {
  title: "Interactive Ecosystem Map"
};

export default async function EcosystemPage() {
  const [projects, tools] = await Promise.all([listProjects(), listTools()]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Ecosystem Map"
        title="A zoomable atlas of Cardano projects, tools, and protocol gravity."
        description="Filter by sector, toggle project and tooling layers, inspect activity heat, and use the map as the fastest way to understand how the ecosystem fits together."
      />
      <div className="mt-8">
        <EcosystemMap projects={projects} tools={tools} />
      </div>
    </div>
  );
}
