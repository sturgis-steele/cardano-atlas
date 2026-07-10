import { RoadmapVisualizer } from "@/components/roadmap/roadmap-visualizer";
import { SectionHeading } from "@/components/ui/section-heading";
import { listRoadmap } from "@/lib/data/repository";

export const metadata = {
  title: "Roadmap"
};

export default async function RoadmapPage() {
  const roadmap = await listRoadmap();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Roadmap"
        title="Track Cardano eras, upgrades, research, and ecosystem impact."
        description="From Byron to Voltaire, this timeline connects protocol work to what builders and users can actually do with the network."
      />
      <div className="mt-8">
        <RoadmapVisualizer items={roadmap} />
      </div>
    </div>
  );
}
