import { NextResponse } from "next/server";

// Cache por 1 hora
export const revalidate = 3600;

interface GitHubStats {
  totalContributions: number;
  publicRepos: number;
  followers: number;
  stars: number;
}

export async function GET() {
  try {
    const username = process.env.GITHUB_USERNAME || "NicolasDiasAlest";

    // Buscar dados do perfil
    const userResponse = await fetch(`https://api.github.com/users/${username}`, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        ...(process.env.GITHUB_TOKEN && {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        }),
      },
      next: { revalidate: 3600 },
    });

    if (!userResponse.ok) {
      throw new Error("Failed to fetch GitHub user data");
    }

    const userData = await userResponse.json();

    // Buscar repos para contar estrelas
    const reposResponse = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          ...(process.env.GITHUB_TOKEN && {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          }),
        },
        next: { revalidate: 3600 },
      }
    );

    const repos = reposResponse.ok ? await reposResponse.json() : [];
    const totalStars = repos.reduce(
      (acc: number, repo: { stargazers_count: number }) => acc + repo.stargazers_count,
      0
    );

    // Dados mockados para contribuições (GraphQL API requer autenticação)
    const stats: GitHubStats = {
      totalContributions: 500, // Placeholder - usar GraphQL para dados reais
      publicRepos: userData.public_repos || 0,
      followers: userData.followers || 0,
      stars: totalStars,
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error("GitHub API Error:", error);

    // Retorna dados placeholder em caso de erro
    return NextResponse.json({
      totalContributions: 50,
      publicRepos: 4,
      followers: 2,
      stars: 0,
    });
  }
}
