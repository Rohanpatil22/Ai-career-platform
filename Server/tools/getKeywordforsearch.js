import { tool } from "@openai/agents";
import { z } from "zod";
import Resume from "../models/Resume.js";
import { findSkills } from "../services/jobMatching.js";

export const getKeywordForSearch = (userId) => tool({
  name: "getKeywordForSearch",
  description: "Read the candidate's latest resume and identify skills for a job search.",
  parameters: z.object({
    action: z.enum(["read_resume"]).describe("Read the signed-in candidate's saved resume."),
  }),
  async execute() {
    const resume = await Resume.findOne({ user: userId }).sort({ createdAt: -1 }).select("rawText").lean();
    if (!resume) return { success: false, message: "No resume found for this user." };
    const resumeText = (resume.rawText || "").slice(0, 12000);
    return { success: true, keywords: findSkills(resumeText), resumeText };
  },
});
