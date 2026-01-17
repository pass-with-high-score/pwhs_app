import { getTeamMembers } from "@/lib/github";
import TeamClient from "./TeamClient";

// Team member GitHub usernames
const TEAM_USERNAMES = ["nqmgaming", "LotusReichhart", "VawnDao"];

// Additional info not available via GitHub API
const memberExtras: Record<string, { role: string; linkedin?: string; twitter?: string }> = {
    nqmgaming: {
        role: "Founder & Lead Developer",
        twitter: "https://twitter.com/nqm_gaming",
    },
    LotusReichhart: {
        role: "Developer",
    },
    VawnDao: {
        role: "Developer",
        linkedin: "https://www.linkedin.com/in/hvdao",
    },
};

export default async function Team() {
    const members = await getTeamMembers(TEAM_USERNAMES);

    // Merge GitHub data with additional info
    const enrichedMembers = members.map((member) => ({
        ...member,
        ...memberExtras[member.login],
    }));

    return <TeamClient members={enrichedMembers} />;
}
