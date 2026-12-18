import { getEntry, type CollectionEntry } from "astro:content";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "../../site.config";

export type ProjectEntry = CollectionEntry<"projects">;
export type ProjectSource = "markdown" | "json" | "github";

export interface Project {
  name: string;
  description: string;
  language?: string;
  topics: string[];
  url: string;
  pinned: boolean;
  stars?: number;
  forks?: number;
  updatedAt?: string;
  archived: boolean;
  source: ProjectSource;
}

interface JsonProject {
  name: string;
  description?: string;
  language?: string;
  topics?: string[];
  url?: string;
  pinned?: boolean;
  stars?: number;
  forks?: number;
  updatedAt?: string;
  archived?: boolean;
  source?: ProjectSource;
}

interface GitHubRepo {
  name: string;
  description?: string | null;
  language?: string | null;
  topics?: string[];
  html_url: string;
  stargazers_count?: number;
  forks_count?: number;
  pushed_at?: string | null;
  updated_at?: string | null;
  archived?: boolean;
}

function normalizeText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function normalizeTopics(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeProject(
  input: Partial<Project> & { name: string },
): Project {
  const name = input.name.trim();
  return {
    name,
    description: input.description?.trim() ?? "",
    language: input.language?.trim() || undefined,
    topics: normalizeTopics(input.topics),
    url:
      input.url?.trim() ||
      `https://github.com/${siteConfig.site.githubUsername}/${name}`,
    pinned: input.pinned ?? false,
    stars: input.stars,
    forks: input.forks,
    updatedAt: input.updatedAt,
    archived: input.archived ?? false,
    source: input.source ?? "markdown",
  };
}

function mergeProject(base: Project, override: Partial<Project>): Project {
  return {
    ...base,
    description: override.description ?? base.description,
    language: override.language ?? base.language,
    topics:
      override.topics && override.topics.length > 0
        ? override.topics
        : base.topics,
    url: override.url ?? base.url,
    pinned: override.pinned ?? base.pinned,
    stars: override.stars ?? base.stars,
    forks: override.forks ?? base.forks,
    updatedAt: override.updatedAt ?? base.updatedAt,
    archived: override.archived ?? base.archived,
    source: override.source ?? base.source,
  };
}

async function readJsonProjects(): Promise<JsonProject[]> {
  const filePath = path.resolve(process.cwd(), "data", "projects.json");

  try {
    const raw = await readFile(filePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    const list = Array.isArray(parsed)
      ? parsed
      : parsed &&
          typeof parsed === "object" &&
          Array.isArray((parsed as { repos?: unknown }).repos)
        ? (parsed as { repos: unknown[] }).repos
        : [];

    return list.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const record = item as Record<string, unknown>;
      const name = normalizeText(record.name);
      if (!name) return [];

      return [
        {
          name,
          description: normalizeText(record.description),
          language: normalizeText(record.language),
          topics:
            record.topics === undefined
              ? undefined
              : normalizeTopics(record.topics),
          url: normalizeText(record.url),
          pinned:
            typeof record.pinned === "boolean" ? record.pinned : undefined,
          stars: typeof record.stars === "number" ? record.stars : undefined,
          forks: typeof record.forks === "number" ? record.forks : undefined,
          updatedAt: normalizeText(record.updatedAt),
          archived:
            typeof record.archived === "boolean"
              ? record.archived
              : undefined,
          source: "json",
        },
      ];
    });
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") {
      console.warn(
        `[projects] Could not read data/projects.json: ${(error as Error).message}`,
      );
    }
    return [];
  }
}

async function fetchGitHubRepos(
  username: string,
): Promise<GitHubRepo[] | null> {
  if (process.env.GITHUB_ENRICH === "false") return null;

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "e1l1ya-site-builder",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      { headers, signal: controller.signal },
    );

    if (!response.ok) {
      console.warn(
        `[projects] GitHub API returned ${response.status}; using local project data.`,
      );
      return null;
    }

    const data: unknown = await response.json();
    return Array.isArray(data) ? (data as GitHubRepo[]) : null;
  } catch (error) {
    console.warn(
      `[projects] GitHub API unavailable (${(error as Error).name}); using local project data.`,
    );
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function getProjects() {
  const entry = await getEntry("projects", "projects");
  if (!entry) throw new Error("Missing content/projects.md");

  const baseProjects = entry.data.repos.map((repo) =>
    normalizeProject({ ...repo, source: "markdown" }),
  );
  const jsonProjects = await readJsonProjects();
  const merged = new Map(
    baseProjects.map((project) => [project.name.toLowerCase(), project]),
  );

  for (const override of jsonProjects) {
    const key = override.name.toLowerCase();
    const existing = merged.get(key);
    merged.set(
      key,
      existing
        ? mergeProject(existing, override)
        : normalizeProject({ ...override, source: "json" }),
    );
  }

  let projects = [...merged.values()];
  const apiRepos = await fetchGitHubRepos(
    entry.data.githubUsername || siteConfig.site.githubUsername,
  );
  let githubLive = false;

  if (apiRepos) {
    const byName = new Map(
      apiRepos.map((repo) => [repo.name.toLowerCase(), repo]),
    );

    projects = projects.map((project) => {
      const live = byName.get(project.name.toLowerCase());
      if (!live) return project;
      githubLive = true;

      return {
        ...project,
        description: project.description || live.description || "",
        language: project.language ?? live.language ?? undefined,
        topics:
          project.topics.length > 0
            ? project.topics
            : normalizeTopics(live.topics),
        url: project.url || live.html_url,
        stars: live.stargazers_count ?? project.stars,
        forks: live.forks_count ?? project.forks,
        updatedAt:
          live.pushed_at ?? live.updated_at ?? project.updatedAt,
        archived: live.archived ?? project.archived,
        source: "github" as const,
      };
    });
  }

  projects.sort(
    (a, b) =>
      Number(b.pinned) - Number(a.pinned) ||
      (b.stars ?? 0) - (a.stars ?? 0) ||
      (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "") ||
      a.name.localeCompare(b.name),
  );

  return { entry, projects, githubLive };
}
