const API_BASE = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:5000/api" : "/api");
const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || "kunalpawar8788";

const toTitleCase = (value) =>
  value
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());

// GitHub's social preview image for the repo. Uses the custom social preview
// if one is set, otherwise GitHub generates a card with the repo name and stats.
const buildProjectImageUrl = (repo) => {
  const owner = repo.owner?.login || GITHUB_USERNAME;
  const cacheKey = repo.pushed_at || repo.updated_at || repo.id || "1";
  return `https://opengraph.githubassets.com/${encodeURIComponent(cacheKey)}/${owner}/${repo.name}`;
};

// Keyword rules used to put AI / LLM / RAG work first, then full stack apps.
const AI_PATTERN =
  /\b(ai|ml|llm|llms|rag|gpt|genai|gen-ai|openai|gemini|claude|langchain|langgraph|llama|ollama|chatbot|agent|agents|agentic|nlp|xai|machine[- ]learning|deep[- ]learning|neural|embedding|embeddings|vector|prediction|predict|classifier|hugging ?face|transformers?|prompt)\b/i;
const FULLSTACK_PATTERN =
  /\b(mern|react|reactjs|node|nodejs|express|mongo|mongodb|full[- ]?stack|nextjs|next|vite|firebase|website|web[- ]?app|portfolio|api|rest|django|flask|fastapi|spring|frontend|backend|dashboard)\b/i;

export const categorizeRepo = (repo) => {
  const haystack = [repo.name?.replace(/[-_]/g, " "), repo.description, ...(repo.topics || [])].filter(Boolean).join(" ");
  if (AI_PATTERN.test(haystack)) return "ai";
  if (FULLSTACK_PATTERN.test(haystack) || ["JavaScript", "TypeScript", "HTML", "CSS"].includes(repo.language)) return "fullstack";
  return "other";
};

const CATEGORY_RANK = { ai: 0, fullstack: 1, other: 2 };

const mapGithubRepoToProject = (repo) => {
  const techStack = Array.from(new Set([repo.language, ...(repo.topics || [])].filter(Boolean))).slice(0, 5);
  const homepage = typeof repo.homepage === "string" ? repo.homepage.trim() : "";
  const liveUrl = homepage || (repo.has_pages ? `https://${GITHUB_USERNAME}.github.io/${repo.name}` : "");

  return {
    _id: repo.id,
    title: toTitleCase(repo.name),
    description: repo.description || `Source code for ${toTitleCase(repo.name)} from my GitHub profile.`,
    image: buildProjectImageUrl(repo),
    techStack,
    liveUrl,
    githubUrl: repo.html_url,
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    updatedAt: repo.pushed_at || repo.updated_at,
    repoName: repo.name,
    category: categorizeRepo(repo),
  };
};

const fetchGithubProjects = async () => {
  const projects = [];
  let page = 1;

  // Bounded pagination so a bad response can never loop forever.
  while (page <= 5) {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&page=${page}&sort=updated`,
      { headers: { Accept: "application/vnd.github+json" } }
    );

    if (!response.ok) {
      throw new Error("Unable to fetch projects from GitHub.");
    }

    const repos = await response.json();
    if (!Array.isArray(repos) || repos.length === 0) break;

    projects.push(...repos.filter((repo) => !repo.fork));
    if (repos.length < 100) break;
    page += 1;
  }

  return projects
    .map(mapGithubRepoToProject)
    .sort((first, second) => {
      const byCategory = CATEGORY_RANK[first.category] - CATEGORY_RANK[second.category];
      if (byCategory !== 0) return byCategory;
      const byScore = second.stars + second.forks - (first.stars + first.forks);
      if (byScore !== 0) return byScore;
      return new Date(second.updatedAt || 0) - new Date(first.updatedAt || 0);
    });
};

const fetchBackendProjects = async () => {
  const response = await fetch(`${API_BASE}/projects`);
  if (!response.ok) {
    throw new Error("Unable to fetch projects.");
  }
  const result = await response.json();
  return (result.data || []).map((project) => ({ category: "other", ...project }));
};

// Cached so About (repo count) and Projects share one request.
let projectsPromise = null;

export const fetchProjects = () => {
  if (!projectsPromise) {
    projectsPromise = fetchGithubProjects()
      .catch(() => fetchBackendProjects())
      .catch((error) => {
        projectsPromise = null; // allow a retry later
        throw error;
      });
  }
  return projectsPromise;
};

export const submitContact = async (payload) => {
  const response = await fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let result = {};
  try {
    result = await response.json();
  } catch {
    // Non-JSON error page (e.g. a proxy or platform error)
  }

  if (!response.ok) {
    throw new Error(result.message || "Failed to submit contact form. Please try again or email me directly.");
  }

  return result;
};
