import { tool } from "@openai/agents";
import { z } from "zod";

const JOBS_API = "https://jobsforceindia.com/api/public/v1/jobs";

export const createSearchForJob = (onJobs = () => {}) => tool({
  name: "searchForJob",
  description: "Search JobsForce India for open jobs using up to three candidate skills or role keywords.",
  parameters: z.object({
    keywords: z.array(z.string().min(1).max(80)).min(1).max(3),
  }),
  async execute({ keywords }) {
    const terms = [...new Set(keywords.map((keyword) => keyword.trim()).filter(Boolean))];
    if (!terms.length) return { success: false, message: "Provide at least one search keyword.", jobs: [] };

    const searches = await Promise.allSettled(terms.map(async (keyword) => {
      const url = new URL(JOBS_API);
      url.searchParams.set("q", keyword);
      url.searchParams.set("per_page", "20");
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error(`JobsForce India returned ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data.results)) throw new Error("Invalid job search response");
      return { keyword, results: data.results };
    }));

    const successful = searches.filter((search) => search.status === "fulfilled");
    if (!successful.length) {
      return { success: false, message: "JobsForce India search is temporarily unavailable.", jobs: [] };
    }

    const jobs = new Map();
    for (const { value: { keyword, results } } of successful) {
      for (const job of results) {
        if (!job.id || !job.url) continue;
        const existing = jobs.get(job.id);
        if (existing) {
          existing.searchKeywords.push(keyword);
          continue;
        }
        jobs.set(job.id, {
          id: job.id,
          title: job.title,
          hiring: job.hiring,
          location: job.location,
          workMode: job.work_mode,
          jobType: job.job_type,
          experience: job.experience?.label || "",
          salary: job.salary?.label || "",
          publishedAt: job.posted_date,
          summary: job.summary,
          url: job.url,
          applyUrl: job.apply_url,
          searchKeywords: [keyword],
        });
      }
    }
    const selectedJobs = [...jobs.values()].sort((a, b) => b.searchKeywords.length - a.searchKeywords.length).slice(0, 20);
    onJobs(selectedJobs);
    return {
      success: true,
      jobs: selectedJobs,
      failedSearches: searches.length - successful.length,
    };
  },
});

export const searchForJob = createSearchForJob();
