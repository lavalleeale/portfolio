import { Project } from "../data/site";

/**
 * Best-effort star counts from the GitHub API at build time. Works without a
 * token (60 requests/hour); if PAT is set it is used for a higher limit. Any
 * failure falls back to the values in data/site.ts so the build never breaks.
 */
export async function withStars(
  projects: Project[],
  owner = "lavalleeale",
): Promise<Project[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
  };
  if (process.env.PAT) headers.Authorization = `Token ${process.env.PAT}`;
  return Promise.all(
    projects.map(async (project) => {
      try {
        const res = await fetch(
          `https://api.github.com/repos/${owner}/${project.repo}`,
          { headers },
        );
        if (!res.ok) return project;
        const data = await res.json();
        if (typeof data.stargazers_count !== "number") return project;
        return { ...project, stars: data.stargazers_count };
      } catch {
        return project;
      }
    }),
  );
}
