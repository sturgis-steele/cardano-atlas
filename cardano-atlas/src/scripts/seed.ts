import { seedGovernance, seedProjects, seedRoadmap, seedTools } from "@/lib/data/seed";

async function main() {
  console.log("Cardano Atlas seed preview");
  console.table({
    projects: seedProjects.length,
    tools: seedTools.length,
    roadmapItems: seedRoadmap.length,
    governanceItems: seedGovernance.length
  });
  console.log("Use database/migrations/001_initial_schema.sql with Supabase/PostgreSQL for durable storage.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
