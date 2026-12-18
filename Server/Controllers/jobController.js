import { run } from "@openai/agents";
import Resume from "../models/Resume.js";
import createJobMatchingAgent from "../agents/jobMatching-agent.js";
import { getJobMatches, safeLink } from "../services/jobMatching.js";

const pendingMatches = new Map();

function readSearchParams(input) {
  const allowed = ["q", "city", "state", "category", "job_type", "work_mode", "fresher", "experience_years", "min_monthly_pay", "posted_within_days", "page"];
  if (Object.keys(input).some((key) => !allowed.includes(key) || typeof input[key] !== "string")) return null;
  const { q = "", page = "1", ...filters } = input;
  if (q.length > 200 || !/^\d+$/.test(page) || Number(page) < 1 || Number(page) > 10) return null;
  if (["city", "state", "category"].some((key) => filters[key]?.length > 80)) return null;
  if (filters.job_type && !["full-time", "part-time", "internship", "contract", "temporary"].includes(filters.job_type)) return null;
  if (filters.work_mode && !["remote", "hybrid", "onsite"].includes(filters.work_mode)) return null;
  if (filters.fresher && !["true", "false"].includes(filters.fresher)) return null;
  if (filters.experience_years && (!/^\d+(\.\d+)?$/.test(filters.experience_years) || Number(filters.experience_years) > 50)) return null;
  if (filters.min_monthly_pay && (!/^\d+$/.test(filters.min_monthly_pay) || Number(filters.min_monthly_pay) > 10000000)) return null;
  if (filters.posted_within_days && !["1", "3", "7", "14", "30"].includes(filters.posted_within_days)) return null;
  return { query: q.trim(), page: Number(page), filters, browse: true };
}

export async function searchJobs(req, res) {
  const search = readSearchParams(req.query);
  if (!search) return res.status(400).json({ message: "Invalid job search filters." });
  try {
    return res.json(await getJobMatches(search));
  } catch (error) {
    console.error("Job search unavailable:", error.message);
    if (error.status === 429) {
      if (error.retryAfter) res.set("Retry-After", error.retryAfter);
      return res.status(429).json({ message: "JobsForce India is receiving too many searches. Please try again shortly." });
    }
    return res.status(503).json({ message: "Job listings are temporarily unavailable. Please try again later." });
  }
}

function makeCard(job, match) {
  const url = safeLink(job.url);
  if (!url) return null;
  return {
    id: job.id, title: job.title, url, applyUrl: safeLink(job.applyUrl),
    company: job.hiring?.type === "agency" ? "JobsForce India recruiting for a confidential client" : job.hiring?.display || job.hiring?.name || "Employer not specified",
    location: [job.location?.city, job.location?.state].filter(Boolean).join(", ") || job.location?.country || "India",
    type: job.jobType || "", workMode: job.workMode || "", experience: job.experience || "",
    salary: job.salary || "", summary: job.summary || "", publishedAt: job.publishedAt, matchScore: null,
    matchedSkills: Array.isArray(match.matchedSkills) ? match.matchedSkills.filter((skill) => typeof skill === "string").slice(0, 6) : [],
    matchReason: typeof match.reason === "string" ? match.reason.slice(0, 500) : "",
  };
}

async function runMatchingAgent(userId) {
  const candidates = new Map();
  let searched = false;
  let matches;
  const agent = await createJobMatchingAgent(userId, {
    onJobs: (jobs) => {
      searched = true;
      for (const job of jobs) candidates.set(String(job.id), job);
    },
    onMatches: (selection) => { matches = selection; },
  });
  await run(agent, "Find suitable open jobs for this candidate using their latest saved resume.", { maxTurns: 8, tracingDisabled: true });
  if (!searched || !matches) throw new Error("Job matching was not completed");
  const seen = new Set();
  return matches.flatMap((match) => {
    const job = candidates.get(match.jobId);
    if (!job || seen.has(match.jobId)) return [];
    seen.add(match.jobId);
    const card = makeCard(job, match);
    return card ? [card] : [];
  }).slice(0, 5);
}

export async function matchJobs(req, res) {
  try {
    const userId = String(req.user._id);
    if (!await Resume.exists({ user: userId })) {
      return res.status(400).json({ code: "RESUME_REQUIRED", message: "Upload a resume before finding matching jobs." });
    }
    if (!pendingMatches.has(userId)) {
      const promise = runMatchingAgent(userId).finally(() => pendingMatches.delete(userId));
      pendingMatches.set(userId, promise);
    }
    const jobs = await pendingMatches.get(userId);
    return res.json({ jobs });
  } catch (error) {
    console.error("Job matching failed:", error.name, error.status || "", error.message);
    if (error.status === 429) {
      return res.status(429).json({ message: "The matching service is busy. Please try again shortly." });
    }
    if (error.status === 401 || error.status === 403) {
      return res.status(503).json({ message: "The matching service could not authenticate. Please contact the administrator." });
    }
    if (!process.env.GROQ_API_KEY) {
      return res.status(503).json({ message: "Job matching is not configured on the server." });
    }
    return res.status(502).json({ message: "Could not complete job matching. Please try again." });
  }
}
