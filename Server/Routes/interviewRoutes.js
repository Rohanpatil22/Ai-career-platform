import { Router } from "express";
import { authMiddleware } from "../middleware/authmiddleware.js";
import { createMockInterview, submitMockInterview } from "../Controllers/interviewController.js";

const router = Router();
router.use(authMiddleware);
router.post("/questions", createMockInterview);
router.post("/feedback", submitMockInterview);

export default router;
