import { ProjectExplorer } from "@/components/explore/project-explorer";
import { SectionHeading } from "@/components/ui/section-heading";
import { listProjects } from "@/lib/data/repository";

export const metadata = {
  title: "Explore Projects"
};

export default async function ExplorePage({
  searchParams
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ q }, projects] = await Promise.all([searchParams, listProjects()]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Explore"
        title="Find Cardano projects by category, signal, and ecosystem role."
        description="Search the catalog, compare metrics, open details, and submit project updates into a moderation-ready queue."
      />
      <div className="mt-8">
        <ProjectExplorer projects={projects} initialQuery={q ?? ""} />
      </div>
    </div>
  );
}
