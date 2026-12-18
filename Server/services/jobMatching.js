const API_URL = "https://jobsforceindia.com/api/public/v1/jobs";
const CACHE_MS = 2 * 60 * 1000;
const cache = new Map();
const pending = new Map();

const skills = [
  "javascript", "typescript", "react", "vue", "angular", "node.js", "express", "next.js",
  "html", "css", "python", "django", "flask", "fastapi", "java", "spring", "c++", "c#",
  ".net", "ruby", "rails", "php", "laravel", "golang", "rust", "swift", "kotlin",
  "sql", "postgresql", "mysql", "mongodb", "redis", "graphql", "docker", "kubernetes",
  "aws", "azure", "gcp", "git", "linux", "terraform", "ci/cd", "jenkins", "figma",
  "product design", "user research", "data analysis", "data science", "machine learning",
  "deep learning", "pytorch", "tensorflow", "pandas", "excel", "tableau", "power bi",
  "sales strategy", "digital marketing", "seo", "content writing", "copywriting",
  "project management", "product management", "customer support", "account management",
  "recruiting", "accounting", "financial analysis", "graphic design", "customer service",
];
const aliases = {
  "node.js": ["node.js", "nodejs", "node js"], "next.js": ["next.js", "nextjs", "next js"],
  postgresql: ["postgresql", "postgres"], golang: ["golang", "go language", "go programming"],
  spring: ["spring boot", "spring framework"], express: ["express.js", "expressjs", "express framework"],
};
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const patterns = skills.map((skill) => ({
  skill,
  pattern: new RegExp(`(^|[^a-z0-9])(?:${(aliases[skill] || [skill]).map(escapeRegex).join("|")})(?=$|[^a-z0-9])`, "i"),
}));

export function findSkills(text) {
  return patterns.filter(({ pattern }) => pattern.test(text || "")).map(({ skill }) => skill);
}

export function safeLink(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (url.hostname === "jobsforceindia.com" || url.hostname.endsWith(".jobsforceindia.com")) ? url.href : "";
  } catch {
    return "";
  }
}

async function searchSource(params) {
  const url = `${API_URL}?${params}`;
  const saved = cache.get(url);
  if (saved && Date.now() - saved.time < CACHE_MS) return saved.data;
  if (pending.has(url)) return pending.get(url);
  const request = (async () => {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) {
      const error = new Error(`JobsForce India returned ${response.status}`);
      error.status = response.status;
      error.retryAfter = response.headers.get("retry-after");
      throw error;
    }
    const data = await response.json();
    if (!Array.isArray(data.results)) throw new Error("Invalid JobsForce India response");
    if (cache.size >= 200) cache.delete(cache.keys().next().value);
    cache.set(url, { time: Date.now(), data });
    return data;
  })();
  pending.set(url, request);
  try {
    return await request;
  } finally {
    pending.delete(url);
  }
}

export async function getJobMatches({ resumeText = "", query = "", page = 1, browse = false, filters = {} } = {}) {
  const resumeSkills = findSkills(resumeText);
  // Search a few specific skills separately because the API treats multiple query words as a conjunction.
  const broadSkills = new Set(["html", "css", "git", "sql", "javascript", "sales strategy", "seo"]);
  const rankedSkills = [...resumeSkills].sort((a, b) => Number(broadSkills.has(a)) - Number(broadSkills.has(b)));
  const terms = query ? [query] : !browse && rankedSkills.length ? rankedSkills.slice(0, 3) : [""];
  const autoSearch = !query && !browse && resumeSkills.length > 0;
  const responses = await Promise.all(terms.map(async (term) => {
    const params = new URLSearchParams({ page: String(page), per_page: "20" });
    if (term) params.set("q", term);
    for (const [key, value] of Object.entries(filters)) if (value !== "" && value != null) params.set(key, String(value));
    return { term, data: await searchSource(params) };
  }));

  const jobsById = new Map();
  for (const { term, data } of responses) {
    for (const job of data.results) {
      const url = safeLink(job.url);
      if (!job.id || !url) continue;
      const existing = jobsById.get(job.id);
      const textSkills = findSkills(`${job.title || ""} ${job.category || ""} ${job.summary || ""}`);
      // Search also covers required skills that are absent from the short summary.
      const matchedSkills = [...new Set([
        ...(existing?.matchedSkills || []),
        ...textSkills.filter((skill) => resumeSkills.includes(skill)),
        ...(autoSearch && !data.notes?.length ? [term] : []),
      ])];
      const observed = new Set([...textSkills, ...matchedSkills]);
      jobsById.set(job.id, {
        id: job.id, title: job.title || "Job opening", url, applyUrl: safeLink(job.apply_url),
        company: job.hiring?.type === "agency" ? "JobsForce India recruiting for a confidential client" : job.hiring?.display || job.hiring?.name || "Employer not specified",
        location: [job.location?.city, job.location?.state].filter(Boolean).join(", ") || job.location?.country || "India",
        type: job.job_type || "", workMode: job.work_mode || "", category: job.category || "",
        salary: job.salary?.label || "", experience: job.experience?.label || "",
        publishedAt: job.posted_date, summary: job.summary || "", matchedSkills,
        matchScore: resumeSkills.length && observed.size ? Math.round(matchedSkills.length / observed.size * 100) : null,
      });
    }
  }
  return {
    jobs: [...jobsById.values()].sort((a, b) => (b.matchScore ?? -1) - (a.matchScore ?? -1)),
    hasResume: Boolean(resumeText), resumeSkills, searchTerms: autoSearch ? terms : [], page,
    hasMore: page < 10 && responses.some(({ data }) => data.has_more),
    notes: [...new Set(responses.flatMap(({ data }) => Array.isArray(data.notes) ? data.notes : []))],
  };
}
