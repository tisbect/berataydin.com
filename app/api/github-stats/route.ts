import { NextResponse } from "next/server";

const GITHUB_USERNAME = "tisbect";

export type GithubRepoStat = {
  name: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  topics: string[];
  url: string;
  homepage: string | null;
  updatedAt: string;
  pushedAt: string;
  isFork: boolean;
  isArchived: boolean;
};

type GithubApiRepo = {
  name?: string;
  description?: string | null;
  stargazers_count?: number;
  forks_count?: number;
  language?: string | null;
  topics?: string[];
  html_url?: string;
  homepage?: string | null;
  updated_at?: string;
  pushed_at?: string;
  fork?: boolean;
  archived?: boolean;
  private?: boolean;
};

function buildHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "berataydin-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function toRepoStat(repo: GithubApiRepo): GithubRepoStat {
  const name = repo.name ?? "";
  return {
    name,
    description: repo.description?.trim() || null,
    stars: Number(repo.stargazers_count ?? 0),
    forks: Number(repo.forks_count ?? 0),
    language: repo.language ?? null,
    topics: Array.isArray(repo.topics)
      ? repo.topics.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
      : [],
    url: repo.html_url || `https://github.com/${GITHUB_USERNAME}/${name}`,
    homepage: repo.homepage?.trim() || null,
    updatedAt: repo.updated_at || "",
    pushedAt: repo.pushed_at || repo.updated_at || "",
    isFork: Boolean(repo.fork),
    isArchived: Boolean(repo.archived),
  };
}

export async function GET() {
  const repos: Record<string, GithubRepoStat> = {};

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed&type=owner`,
      {
        headers: buildHeaders(),
        next: { revalidate: 300 },
      },
    );

    if (res.ok) {
      const data = (await res.json()) as GithubApiRepo[];
      if (Array.isArray(data)) {
        for (const repo of data) {
          if (!repo?.name || repo.private) continue;
          const key = repo.name.toLowerCase();
          if (key === GITHUB_USERNAME) continue;
          repos[key] = toRepoStat(repo);
        }
      }
    }

    if (!repos["berataydin.com"]) {
      const singleRes = await fetch(
        `https://api.github.com/repos/${GITHUB_USERNAME}/berataydin.com`,
        {
          headers: buildHeaders(),
          next: { revalidate: 300 },
        },
      );
      if (singleRes.ok) {
        const single = (await singleRes.json()) as GithubApiRepo;
        if (single?.name) {
          repos["berataydin.com"] = toRepoStat(single);
        }
      }
    }

    return NextResponse.json(
      { ok: true, live: Object.keys(repos).length > 0, repos },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { ok: true, live: false, repos },
      {
        headers: {
          "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
        },
      },
    );
  }
}
