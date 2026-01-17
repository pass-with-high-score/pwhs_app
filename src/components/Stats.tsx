import { getOrgStats } from "@/lib/github";
import StatsClient from "./StatsClient";

export default async function Stats() {
    const stats = await getOrgStats();

    return <StatsClient stats={stats} />;
}
