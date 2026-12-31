import { getTeamMembers } from "@/lib/github";
import TeamClient from "./TeamClient";

const TEAM_USERNAMES = ["nqmgaming"];

const memberExtras: Record<
  string,
  { role: string; twitter?: string; playStore?: string }
> = {
  nqmgaming: {
    role: "Founder & Lead Engineer",
    twitter: "https://twitter.com/nqm_gaming",
    playStore: "https://play.google.com/store/apps/developer?id=NQM+Innovation+Lab",
  },
};

export default async function Team() {
  const members = await getTeamMembers(TEAM_USERNAMES);

  const enrichedMembers =
    members.length > 0
      ? members.map((member) => ({
          ...member,
          ...memberExtras[member.login],
        }))
      : [
          {
            login: "nqmgaming",
            name: "Nguyen Quang Minh",
            avatar_url: "https://avatars.githubusercontent.com/u/92243225?v=4",
            html_url: "https://github.com/nqmgaming",
            bio: "Building privacy-first Android apps & open-source developer tools at PWHS (NQM Innovation Lab).",
            company: "PWHS",
            location: "Vietnam",
            twitter_username: "nqm_gaming",
            followers: 0,
            following: 0,
            public_repos: 63,
            role: "Founder & Lead Engineer",
            twitter: "https://twitter.com/nqm_gaming",
            playStore:
              "https://play.google.com/store/apps/developer?id=NQM+Innovation+Lab",
          },
        ];

  return <TeamClient members={enrichedMembers} />;
}
