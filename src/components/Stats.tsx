import StatsClient from "./StatsClient";
import type { EcosystemMetrics } from "@/lib/github";

interface StatsProps {
  metrics: EcosystemMetrics;
}

export default function Stats({ metrics }: StatsProps) {
  return <StatsClient metrics={metrics} />;
}
