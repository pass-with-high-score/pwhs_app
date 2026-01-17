// GitHub API utilities for fetching organization data
// Uses Next.js server-side fetching with ISR revalidation

const ORG_NAME = "pass-with-high-score";
const GITHUB_API = "https://api.github.com";

// Cache revalidation time (1 hour)
const REVALIDATE_TIME = 3600;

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

export interface OrgStats {
    repos: number;
    stars: number;
    followers: number;
}

// Fetch organization info
export async function getOrganization(): Promise<GitHubOrg | null> {
    try {
        const res = await fetch(`${GITHUB_API}/orgs/${ORG_NAME}`, {
            next: { revalidate: REVALIDATE_TIME },
            headers: {
                Accept: "application/vnd.github.v3+json",
            },
        });

        if (!res.ok) return null;
        return res.json();
    } catch {
        return null;
    }
}

// Fetch all public repos for the organization
export async function getOrgRepos(): Promise<GitHubRepo[]> {
    try {
        const res = await fetch(
            `${GITHUB_API}/orgs/${ORG_NAME}/repos?sort=stars&direction=desc&per_page=100`,
            {
                next: { revalidate: REVALIDATE_TIME },
                headers: {
                    Accept: "application/vnd.github.v3+json",
                },
            }
        );

        if (!res.ok) return [];
        return res.json();
    } catch {
        return [];
    }
}

// Fetch a specific user's info
export async function getUser(username: string): Promise<GitHubUser | null> {
    try {
        const res = await fetch(`${GITHUB_API}/users/${username}`, {
            next: { revalidate: REVALIDATE_TIME },
            headers: {
                Accept: "application/vnd.github.v3+json",
            },
        });

        if (!res.ok) return null;
        return res.json();
    } catch {
        return null;
    }
}

// Get aggregated stats for the organization
export async function getOrgStats(): Promise<OrgStats> {
    const [org, repos] = await Promise.all([
        getOrganization(),
        getOrgRepos(),
    ]);

    const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);

    return {
        repos: org?.public_repos ?? repos.length,
        stars: totalStars,
        followers: org?.followers ?? 0,
    };
}

// Get top repos by stars
export async function getTopRepos(limit: number = 6): Promise<GitHubRepo[]> {
    const repos = await getOrgRepos();
    return repos
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, limit);
}

// Get multiple users' info
export async function getTeamMembers(usernames: string[]): Promise<GitHubUser[]> {
    const users = await Promise.all(usernames.map(getUser));
    return users.filter((user): user is GitHubUser => user !== null);
}

// Language colors mapping
export const languageColors: Record<string, string> = {
    Kotlin: "#A97BFF",
    Swift: "#FA7343",
    TypeScript: "#3178C6",
    JavaScript: "#F7DF1E",
    Python: "#3776AB",
    Java: "#B07219",
    "C++": "#F34B7D",
    Go: "#00ADD8",
    Rust: "#DEA584",
    default: "#00FF88",
};

export function getLanguageColor(language: string | null): string {
    if (!language) return languageColors.default;
    return languageColors[language] || languageColors.default;
}
