"use client";

import { useEffect, useState } from "react";
import type { GithubRepoStat } from "@/app/api/github-stats/route";

type RepoStatsMap = Record<string, GithubRepoStat>;

let cachedStats: RepoStatsMap | null = null;
let inflightRequest: Promise<RepoStatsMap> | null = null;

async function loadGithubStats(): Promise<RepoStatsMap> {
  if (cachedStats) return cachedStats;
  if (inflightRequest) return inflightRequest;

  inflightRequest = fetch("/api/github-stats")
    .then(async (res) => {
      if (!res.ok) return {};
      const data = (await res.json()) as { repos?: RepoStatsMap };
      const map = data?.repos ?? {};
      cachedStats = map;
      return map;
    })
    .catch(() => ({}))
    .finally(() => {
      inflightRequest = null;
    });

  return inflightRequest;
}

export function useGithubStats() {
  const [stats, setStats] = useState<RepoStatsMap>(() => cachedStats ?? {});

  useEffect(() => {
    let active = true;
    void loadGithubStats().then((map) => {
      if (active) setStats(map);
    });
    return () => {
      active = false;
    };
  }, []);

  return stats;
}
