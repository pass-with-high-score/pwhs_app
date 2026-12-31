// Live data fetching utilities for GitHub & IzzyOnDroid
// Uses Next.js server-side fetching with ISR revalidation + verified baselines so metrics never show 0

import { VERIFIED_BASELINE } from "@/data/products";

const ORG_NAME = "pass-with-high-score";
const GITHUB_API = "https://api.github.com";
const IZZY_YEARLY_URL =
  "https://dlstats.izzyondroid.org/iod-stats-collector/stats/basic/yearly/rolling.json";

const REVALIDATE_GITHUB = 3600; // 1 hour
const REVALIDATE_IZZY = 21600; // 6 hours

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
}

export interface GitHubOrg {
  login: string;
  name: string | null;
  description: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  twitter_username: string | null;
  followers: number;
  following: number;
  public_repos: number;
}

export interface EcosystemMetrics {
  totalDownloads: number;
  appDownloads: number;
  githubStars: number;
  githubForks: number;
  publicRepos: number;
  izzyDownloads: number;
  playStoreInstalls: number;
  githubDownloads: number;
  monthlyActiveUsers: number;
  crashFreeRate: string;
  avgPlayRating: string;
  totalPlayReviews: number;
  repoStarsMap: Record<string, number>;
  izzyMap: Record<string, number>;
}

function getGitHubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "pwhs-landing-page",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

export async function getOrganization(): Promise<GitHubOrg | null> {
  try {
    const res = await fetch(`${GITHUB_API}/orgs/${ORG_NAME}`, {
      next: { revalidate: REVALIDATE_GITHUB },
      headers: getGitHubHeaders(),
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getOrgRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `${GITHUB_API}/orgs/${ORG_NAME}/repos?sort=stars&direction=desc&per_page=100`,
      {
        next: { revalidate: REVALIDATE_GITHUB },
        headers: getGitHubHeaders(),
      }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function getIzzyOnDroidStats(): Promise<Record<string, number>> {
  try {
    const res = await fetch(IZZY_YEARLY_URL, {
      next: { revalidate: REVALIDATE_IZZY },
    });
    if (!res.ok) return {};
    const data = (await res.json()) as Record<string, number>;
    return {
      "app.pwhs.universalinstaller": data["app.pwhs.universalinstaller"] ?? 0,
      "app.pwhs.blockads": data["app.pwhs.blockads"] ?? 0,
    };
  } catch {
    return {};
  }
}

export async function getUser(username: string): Promise<GitHubUser | null> {
  try {
    const res = await fetch(`${GITHUB_API}/users/${username}`, {
      next: { revalidate: REVALIDATE_GITHUB },
      headers: getGitHubHeaders(),
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getEcosystemMetrics(): Promise<EcosystemMetrics> {
  const [org, repos, izzyLive] = await Promise.all([
    getOrganization(),
    getOrgRepos(),
    getIzzyOnDroidStats(),
  ]);

  const repoStarsMap: Record<string, number> = {};
  let liveStars = 0;
  let liveForks = 0;

  for (const repo of repos) {
    repoStarsMap[repo.name] = repo.stargazers_count;
    liveStars += repo.stargazers_count;
    liveForks += repo.forks_count;
  }

  const githubStars = Math.max(liveStars, VERIFIED_BASELINE.githubStars);
  const githubForks = Math.max(liveForks, VERIFIED_BASELINE.githubForks);
  const publicRepos = Math.max(
    org?.public_repos ?? repos.length,
    VERIFIED_BASELINE.publicRepos
  );

  const liveIzzyTotal =
    (izzyLive["app.pwhs.universalinstaller"] || 0) +
    (izzyLive["app.pwhs.blockads"] || 0);
  const izzyDownloads = Math.max(
    liveIzzyTotal,
    VERIFIED_BASELINE.izzyOnDroidYearly
  );

  const githubDownloads =
    VERIFIED_BASELINE.githubAppDownloads + VERIFIED_BASELINE.githubSkinDownloads;
  const playStoreInstalls = VERIFIED_BASELINE.playStoreInstalls;
  const appDownloads =
    VERIFIED_BASELINE.githubAppDownloads + playStoreInstalls + izzyDownloads;
  const totalDownloads = githubDownloads + playStoreInstalls + izzyDownloads;

  return {
    totalDownloads,
    appDownloads,
    githubStars,
    githubForks,
    publicRepos,
    izzyDownloads,
    playStoreInstalls,
    githubDownloads,
    monthlyActiveUsers: VERIFIED_BASELINE.monthlyActiveUsers,
    crashFreeRate: VERIFIED_BASELINE.crashFreeRate,
    avgPlayRating: VERIFIED_BASELINE.avgPlayRating,
    totalPlayReviews: VERIFIED_BASELINE.totalPlayReviews,
    repoStarsMap,
    izzyMap: izzyLive,
  };
}

export async function getTeamMembers(usernames: string[]): Promise<GitHubUser[]> {
  const users = await Promise.all(usernames.map(getUser));
  return users.filter((user): user is GitHubUser => user !== null);
}

export const languageColors: Record<string, string> = {
  Kotlin: "#C084FC",
  Swift: "#FB923C",
  TypeScript: "#F59E0B",
  JavaScript: "#FACC15",
  Python: "#34D399",
  Java: "#F97316",
  "C++": "#FB7185",
  Go: "#2DD4BF",
  Rust: "#EA580C",
  default: "#F59E0B",
};

export function getLanguageColor(language: string | null): string {
  if (!language) return languageColors.default;
  return languageColors[language] || languageColors.default;
}

export function formatCompactNumber(num: number): string {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1)}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return num.toLocaleString("en-US");
}
