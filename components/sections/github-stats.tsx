"use client";

import Image from "next/image";
import {
  Activity,
  BookOpen,
  ExternalLink,
  GitFork,
  Github,
  Loader2,
  RefreshCw,
  Star,
  Users
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/site";

type GitHubData = {
  profile: {
    login: string;
    name: string | null;
    avatarUrl: string;
    profileUrl: string;
    bio: string | null;
    publicRepos: number;
    followers: number;
    following: number;
  };
  totals: { stars: number; forks: number };
  languages: Array<{ name: string; percentage: number }>;
  repositories: Array<{
    id: number;
    name: string;
    url: string;
    description: string | null;
    language: string | null;
    stars: number;
    forks: number;
    updatedAt: string;
  }>;
  activity: Array<{ id: string; type: string; repository: string; createdAt: string }>;
  updatedAt: string;
};

const languageColors: Record<string, string> = {
  CSS: "#a855f7",
  HTML: "#f97316",
  JavaScript: "#facc15",
  TypeScript: "#3b82f6",
  Python: "#22d3ee",
  PHP: "#818cf8",
  Java: "#ef4444",
  "C++": "#ec4899"
};

export function GithubStats() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadGithub = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/github", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not load GitHub activity.");
      setData(result);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load GitHub activity.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGithub();
  }, [loadGithub]);

  return (
    <section id="github" className="section-pad relative overflow-hidden bg-secondary/25">
      <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-violet-500/10 blur-[110px]" />
      <div className="absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" />
      <div className="container relative">
        <SectionHeading
          eyebrow="GitHub"
          title="Live code, repositories, and activity."
          description={`Real-time public repository data for @${siteConfig.githubUsername}, refreshed directly through the GitHub API.`}
        />

        {loading && !data ? (
          <Card className="mx-auto grid min-h-72 max-w-5xl place-items-center border-primary/15 bg-card/70">
            <div className="text-center">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
              <p className="mt-4 text-sm text-muted-foreground">Loading live GitHub activity…</p>
            </div>
          </Card>
        ) : error && !data ? (
          <Card className="mx-auto max-w-3xl border-rose-500/20 bg-rose-500/5 p-8 text-center">
            <p className="text-sm text-rose-300">{error}</p>
            <Button className="mt-5" variant="outline" onClick={() => void loadGithub()}>
              <RefreshCw className="h-4 w-4" /> Try again
            </Button>
          </Card>
        ) : data ? (
          <div className="mx-auto max-w-6xl">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                Live data · updated {formatRelativeDate(data.updatedAt)}
              </div>
              <Button variant="outline" size="sm" disabled={loading} onClick={() => void loadGithub()}>
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>

            <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
              <Card className="relative overflow-hidden border-violet-500/20 bg-card/80 p-6">
                <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full bg-gradient-to-bl from-violet-500/15 to-transparent" />
                <div className="relative flex items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-2xl border-2 border-violet-400/50 shadow-lg shadow-violet-500/15">
                    <Image src={data.profile.avatarUrl} alt={data.profile.login} fill sizes="64px" className="object-cover" unoptimized />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xl font-semibold">{data.profile.name || data.profile.login}</p>
                    <a href={data.profile.profileUrl} target="_blank" rel="noreferrer" className="text-sm text-violet-300 hover:text-violet-200">
                      @{data.profile.login}
                    </a>
                  </div>
                </div>
                <p className="relative mt-5 min-h-12 text-sm leading-6 text-muted-foreground">
                  {data.profile.bio || "Building practical software and sharing the work publicly on GitHub."}
                </p>
                <div className="relative mt-6 grid grid-cols-2 gap-3">
                  <Stat icon={BookOpen} label="Repositories" value={data.profile.publicRepos} color="text-cyan-300" />
                  <Stat icon={Star} label="Stars earned" value={data.totals.stars} color="text-amber-300" />
                  <Stat icon={GitFork} label="Total forks" value={data.totals.forks} color="text-pink-300" />
                  <Stat icon={Users} label="Followers" value={data.profile.followers} color="text-violet-300" />
                </div>
                <Button asChild className="relative mt-5 w-full bg-violet-500 text-white hover:bg-violet-400">
                  <a href={data.profile.profileUrl} target="_blank" rel="noreferrer">
                    <Github className="h-4 w-4" /> Open GitHub Profile
                  </a>
                </Button>
              </Card>

              <Card className="border-primary/20 bg-card/80 p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Language footprint</p>
                    <h3 className="mt-2 text-xl font-semibold">Most-used technologies</h3>
                  </div>
                  <Activity className="h-6 w-6 text-primary" />
                </div>
                <div className="flex h-3 overflow-hidden rounded-full bg-secondary">
                  {data.languages.map((language) => (
                    <span
                      key={language.name}
                      style={{ width: `${language.percentage}%`, backgroundColor: languageColor(language.name) }}
                      title={`${language.name} ${language.percentage}%`}
                    />
                  ))}
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {data.languages.map((language) => (
                    <div key={language.name} className="flex items-center justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-2 text-sm">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: languageColor(language.name) }} />
                        <span className="truncate">{language.name}</span>
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{language.percentage}%</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 border-t pt-6">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Recent public activity</p>
                  <div className="grid gap-3">
                    {data.activity.length ? (
                      data.activity.slice(0, 3).map((activity) => (
                        <div key={activity.id} className="flex items-start justify-between gap-4 rounded-xl border bg-secondary/30 px-4 py-3">
                          <p className="text-sm">
                            <span className="text-primary">{activity.type}</span>{" "}
                            <span className="font-medium">{activity.repository}</span>
                          </p>
                          <span className="shrink-0 text-xs text-muted-foreground">{formatRelativeDate(activity.createdAt)}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No recent public events are available.</p>
                    )}
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data.repositories.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border bg-card/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Github className="h-5 w-5 text-violet-300" />
                    <ExternalLink className="h-4 w-4 text-muted-foreground transition group-hover:text-primary" />
                  </div>
                  <h3 className="mt-5 truncate font-semibold group-hover:text-primary">{repo.name}</h3>
                  <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-muted-foreground">
                    {repo.description || "Public GitHub repository"}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{repo.language || "Code"}</span>
                    <span className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><Star className="h-3 w-3 text-amber-300" />{repo.stars}</span>
                      <span className="flex items-center gap-1"><GitFork className="h-3 w-3 text-pink-300" />{repo.forks}</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  color
}: {
  icon: typeof Github;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-xl border bg-background/45 p-3">
      <Icon className={`h-4 w-4 ${color}`} />
      <p className="mt-3 text-xl font-semibold">{value}</p>
      <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}

function languageColor(language: string) {
  return languageColors[language] || "#94a3b8";
}

function formatRelativeDate(date: string) {
  const difference = Date.now() - new Date(date).getTime();
  const minutes = Math.max(1, Math.floor(difference / 60_000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(date));
}
