import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
};

type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  languages_url: string;
};

type GitHubEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
};

const githubHeaders = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "portfolio-github-dashboard",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})
};

export async function GET() {
  const username = siteConfig.githubUsername;

  try {
    const [userResponse, reposResponse, eventsResponse] = await Promise.all([
      githubFetch(`https://api.github.com/users/${username}`),
      githubFetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
      githubFetch(`https://api.github.com/users/${username}/events/public?per_page=12`)
    ]);

    if (!userResponse.ok || !reposResponse.ok) {
      return NextResponse.json(
        { error: "GitHub data is temporarily unavailable." },
        { status: userResponse.status === 403 || reposResponse.status === 403 ? 429 : 502 }
      );
    }

    const user = (await userResponse.json()) as GitHubUser;
    const repositories = ((await reposResponse.json()) as GitHubRepo[]).filter((repo) => !repo.fork && !repo.archived);
    const events = eventsResponse.ok ? ((await eventsResponse.json()) as GitHubEvent[]) : [];
    const featuredRepos = repositories.slice(0, 12);

    const languageResults = await Promise.all(
      featuredRepos.map(async (repo) => {
        const response = await githubFetch(repo.languages_url);
        return response.ok ? ((await response.json()) as Record<string, number>) : {};
      })
    );

    const languageBytes = languageResults.reduce<Record<string, number>>((totals, languages) => {
      Object.entries(languages).forEach(([language, bytes]) => {
        totals[language] = (totals[language] || 0) + bytes;
      });
      return totals;
    }, {});

    const languageTotal = Object.values(languageBytes).reduce((total, bytes) => total + bytes, 0);
    const languages = Object.entries(languageBytes)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, bytes]) => ({
        name,
        percentage: languageTotal ? Number(((bytes / languageTotal) * 100).toFixed(1)) : 0
      }));

    return NextResponse.json(
      {
        profile: {
          login: user.login,
          name: user.name,
          avatarUrl: user.avatar_url,
          profileUrl: user.html_url,
          bio: user.bio,
          publicRepos: user.public_repos,
          followers: user.followers,
          following: user.following
        },
        totals: {
          stars: repositories.reduce((total, repo) => total + repo.stargazers_count, 0),
          forks: repositories.reduce((total, repo) => total + repo.forks_count, 0)
        },
        languages,
        repositories: repositories.slice(0, 4).map((repo) => ({
          id: repo.id,
          name: repo.name,
          url: repo.html_url,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          updatedAt: repo.updated_at
        })),
        activity: events.slice(0, 5).map((event) => ({
          id: event.id,
          type: formatEventType(event.type),
          repository: event.repo.name.replace(`${username}/`, ""),
          createdAt: event.created_at
        })),
        updatedAt: new Date().toISOString()
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1800"
        }
      }
    );
  } catch {
    return NextResponse.json({ error: "Could not connect to GitHub right now." }, { status: 502 });
  }
}

function githubFetch(url: string) {
  return fetch(url, {
    headers: githubHeaders,
    next: { revalidate: 600 }
  });
}

function formatEventType(type: string) {
  const labels: Record<string, string> = {
    CreateEvent: "Created",
    DeleteEvent: "Deleted",
    ForkEvent: "Forked",
    IssuesEvent: "Updated an issue in",
    IssueCommentEvent: "Commented in",
    PullRequestEvent: "Updated a pull request in",
    PushEvent: "Pushed to",
    ReleaseEvent: "Published a release in",
    WatchEvent: "Starred"
  };

  return labels[type] || type.replace(/Event$/, "");
}
