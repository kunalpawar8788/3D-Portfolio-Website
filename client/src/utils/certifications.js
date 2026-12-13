import { certifications as localCertifications } from "../data/portfolio";

const API_BASE = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:5000/api" : "/api");

const AI_PATTERN =
  /\b(ai|artificial intelligence|machine learning|deep learning|generative|genai|llms?|prompt|neural|nlp|agentic|chatgpt|gpt|copilot)\b/i;
const DATA_PATTERN = /\b(data(?! ?cent(er|re))|excel|sql|analytics?|analysis|python|statistics|power bi|tableau)\b/i;
const CLOUD_PATTERN = /\b(aws|amazon web services|cloud|oracle|kubernetes|containers?|docker|linux|devops|networking|azure|gcp)\b/i;

const PALETTE = { ai: "#a78bfa", data: "#22d3ee", cloud: "#38bdf8", other: "#60a5fa" };

export const CATEGORY_LABELS = { all: "All", ai: "AI & ML", data: "Data", cloud: "Cloud & Infra", other: "More" };
export const CATEGORY_ORDER = ["ai", "data", "cloud", "other"];

export const categorize = (cert) => {
  const text = [cert.title, cert.issuer, ...(cert.skills || [])].join(" ");
  if (AI_PATTERN.test(text)) return "ai";
  if (DATA_PATTERN.test(text)) return "data";
  if (CLOUD_PATTERN.test(text)) return "cloud";
  return "other";
};

// "December 9, 2025", "2025-09-28" and "2026" all become sortable timestamps.
const toTime = (date) => {
  if (!date) return 0;
  const value = String(date).trim();
  if (/^\d{4}$/.test(value)) return Date.UTC(Number(value), 0, 1);
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
};

const formatDate = (date) => {
  const value = String(date || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}/.test(value)) return value;
  return new Date(`${value.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
};

const keyOf = (cert) => cert.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// Order: new Credly badges (newest first), then portfolio.js in the order written there.
// A Credly badge with the same title as a hand-written entry replaces it in place
// (it carries a verify link), keeping any details Credly doesn't have.
export const mergeCertifications = (remote = [], local = localCertifications) => {
  const localKeys = new Set(local.map(keyOf));
  const remoteByKey = new Map(remote.filter((cert) => cert?.title).map((cert) => [keyOf(cert), cert]));

  const fromLocal = local.map((cert) => {
    const match = remoteByKey.get(keyOf(cert));
    if (!match) return { ...cert, source: cert.source || "manual" };
    return {
      ...cert,
      ...Object.fromEntries(Object.entries(match).filter(([, value]) => value !== "" && value != null)),
      skills: match.skills?.length ? match.skills : cert.skills || [],
    };
  });
  const onlyRemote = [...remoteByKey.values()]
    .filter((cert) => !localKeys.has(keyOf(cert)))
    .sort((a, b) => toTime(b.date) - toTime(a.date));

  return [...onlyRemote, ...fromLocal].map((cert) => {
    const category = categorize(cert);
    return { ...cert, date: formatDate(cert.date), category, color: cert.color || PALETTE[category] };
  });
};

export const fetchRemoteCertifications = async () => {
  try {
    const response = await fetch(`${API_BASE}/certifications`, { headers: { Accept: "application/json" } });
    if (!response.ok) return { source: "error", items: [] };
    const data = await response.json();
    return { source: data.source || "none", items: Array.isArray(data.items) ? data.items : [] };
  } catch {
    return { source: "error", items: [] };
  }
};
