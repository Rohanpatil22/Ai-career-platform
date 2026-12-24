import Resume from "../models/Resume.js";
import { generateInterviewQuestions, evaluateInterview } from "../services/mockInterviewService.js";

const types = ["Mixed", "Technical", "Behavioral"];

function validRole(role) {
  return typeof role === "string" && role.trim().length >= 2 && role.trim().length <= 100;
}

function serviceError(res, error) {
  console.error("Mock interview service failed:", error.status || "", error.message);
  if (error.status === 429) return res.status(429).json({ message: "The interview service is busy. Please try again shortly." });
  if (!process.env.GROQ_API_KEY || error.status === 401 || error.status === 403) {
    return res.status(503).json({ message: "The interview service is not configured or could not authenticate." });
  }
  return res.status(502).json({ message: "Could not complete the interview request. Please try again." });
}

export async function createMockInterview(req, res) {
  try {
    const resume = await Resume.findOne({ user: req.user._id }).sort({ createdAt: -1 }).select("rawText");
    if (!resume?.rawText?.trim()) return res.status(404).json({ code: "RESUME_REQUIRED", message: "Upload and analyze your resume to start a personalized interview." });
    const questions = await generateInterviewQuestions({ resumeText: resume.rawText });
    return res.json({ questions });
  } catch (error) {
    return serviceError(res, error);
  }
}

export async function submitMockInterview(req, res) {
  const { role, type, answers } = req.body || {};
  if (!validRole(role) || !types.includes(type) || !Array.isArray(answers) || answers.length !== 5 ||
      answers.some((item) => typeof item?.question !== "string" || !item.question.trim() || item.question.length > 1000 ||
        typeof item?.answer !== "string" || !item.answer.trim() || item.answer.length > 5000)) {
    return res.status(400).json({ message: "Provide an answer for each of the five questions." });
  }
  try {
    const feedback = await evaluateInterview({
      role: role.trim(), type,
      answers: answers.map(({ question, answer }) => ({ question, answer })),
    });
    return res.json(feedback);
  } catch (error) {
    return serviceError(res, error);
  }
}
