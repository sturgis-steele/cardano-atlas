import type { EcosystemProject, EcosystemTool, ProjectCategory, ProjectStatus } from "@/lib/types";

export type ProjectFilter = {
  query?: string;
  category?: ProjectCategory | "All";
  status?: ProjectStatus | "All";
  tag?: string;
  sort?: "trending" | "name" | "tvl" | "activity" | "newest";
};

function normalize(value: string) {
  return value.toLowerCase().trim();
}

export function filterProjects(projects: EcosystemProject[], filter: ProjectFilter) {
  const query = normalize(filter.query ?? "");
  const tag = normalize(filter.tag ?? "");

  const filtered = projects.filter((project) => {
    const matchesQuery =
      !query ||
      [project.name, project.summary, project.description, project.category, ...project.tags]
        .join(" ")
        .toLowerCase()
        .includes(query);
    const matchesCategory = !filter.category || filter.category === "All" || project.category === filter.category;
    const matchesStatus = !filter.status || filter.status === "All" || project.status === filter.status;
    const matchesTag = !tag || project.tags.some((projectTag) => normalize(projectTag) === tag);

    return matchesQuery && matchesCategory && matchesStatus && matchesTag;
  });

  return filtered.sort((a, b) => {
    switch (filter.sort) {
      case "name":
        return a.name.localeCompare(b.name);
      case "tvl":
        return (b.metrics.tvlUsd ?? 0) - (a.metrics.tvlUsd ?? 0);
      case "activity":
        return (b.metrics.tx24h ?? 0) - (a.metrics.tx24h ?? 0);
      case "newest":
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      case "trending":
      default:
        return b.metrics.trendScore - a.metrics.trendScore;
    }
  });
}

export function filterTools(tools: EcosystemTool[], query = "") {
  const normalized = normalize(query);
  if (!normalized) return tools;

  return tools.filter((tool) =>
    [tool.name, tool.summary, tool.category, ...tool.tags].join(" ").toLowerCase().includes(normalized)
  );
}
