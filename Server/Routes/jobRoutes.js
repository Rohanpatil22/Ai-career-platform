import express from "express";
import { searchJobs, matchJobs } from "../Controllers/jobController.js";
import { authMiddleware } from "../middleware/authmiddleware.js";

const router = express.Router();

router.get("/search", searchJobs);
router.post("/matches", authMiddleware, matchJobs);

export default router;
