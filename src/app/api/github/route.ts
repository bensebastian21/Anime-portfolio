import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const username = "bensebastian21";
  const token = process.env.GITHUB_TOKEN;

  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };

  if (token) {
    headers.Authorization = `token ${token}`;
  }

  try {
    // Fetch user profile
    const userRes = await fetch(`https://api.github.com/users/${username}`, {
      headers,
      next: { revalidate: 60 },
    });

    // Fetch user repos
    const reposRes = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
      { headers, next: { revalidate: 60 } }
    );

    if (!userRes.ok || !reposRes.ok) {
      throw new Error("Failed to fetch GitHub data");
    }

    const user = await userRes.json();
    const repos = await reposRes.json();

    // Calculate stats
    let totalStars = 0;
    const languages: Record<string, number> = {};

    repos.forEach((repo: { stargazers_count: number; language: string | null }) => {
      totalStars += repo.stargazers_count;
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1;
      }
    });

    // Sort languages
    const topLanguages = Object.entries(languages)
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .slice(0, 3)
      .map(([name]) => name);

    return NextResponse.json({
      profile: {
        followers: user.followers,
        public_repos: user.public_repos,
        avatar_url: user.avatar_url,
        html_url: user.html_url,
      },
      stats: {
        totalStars,
        topLanguages,
      },
      // Return top 4 most recent/starred repos
      recentRepos: repos
        .filter((r: { fork: boolean }) => !r.fork)
        .sort((a: { stargazers_count: number }, b: { stargazers_count: number }) => b.stargazers_count - a.stargazers_count)
        .slice(0, 4)
        .map((r: { id: number; name: string; description: string | null; html_url: string; stargazers_count: number; language: string | null }) => ({
          id: r.id,
          name: r.name,
          description: r.description,
          url: r.html_url,
          stars: r.stargazers_count,
          language: r.language,
        })),
    });
  } catch (error) {
    console.error(error);
    // Fallback data
    return NextResponse.json({
      profile: {
        followers: 0,
        public_repos: 0,
        avatar_url: "",
        html_url: "https://github.com/bensebastian21",
      },
      stats: {
        totalStars: 0,
        topLanguages: ["JavaScript", "TypeScript", "HTML"],
      },
      recentRepos: [],
    });
  }
}
