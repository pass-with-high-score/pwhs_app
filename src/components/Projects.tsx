import ProjectsClient from "./ProjectsClient";
import { FLAGSHIP_PRODUCTS, ECOSYSTEM_TOOLS } from "@/data/products";
import type { EcosystemMetrics } from "@/lib/github";

interface ProjectsProps {
  metrics: EcosystemMetrics;
}

export default function Projects({ metrics }: ProjectsProps) {
  const enrichedFlagship = FLAGSHIP_PRODUCTS.map((product) => {
    const liveStars = product.repoName
      ? metrics.repoStarsMap[product.repoName]
      : undefined;
    const stars = liveStars
      ? Math.max(liveStars, product.metrics.baselineStars ?? 0)
      : product.metrics.baselineStars;

    return {
      ...product,
      liveStars,
      displayStars: stars,
    };
  });

  const enrichedTools = ECOSYSTEM_TOOLS.map((tool) => {
    const liveStars = metrics.repoStarsMap[tool.repoName];
    return {
      ...tool,
      stars: liveStars ? Math.max(liveStars, tool.baselineStars) : tool.baselineStars,
    };
  });

  return (
    <ProjectsClient
      flagship={enrichedFlagship}
      tools={enrichedTools}
      totalRepos={metrics.publicRepos}
    />
  );
}
