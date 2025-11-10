import express, { Request, Response } from "express";
import { addJob, findMatchingCandidates } from "../services/jobService";
import { log } from "../utils/logger";

const router = express.Router();

/**
 * @route POST /api/jobs
 * @desc Add a new job posting
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: "Title and description are required" });
    }

    await addJob(title, description);
    res.status(201).json({ message: "Job added successfully" });
  } catch (error: any) {
    console.error("❌ Error adding job:", error.message);
    res.status(500).json({ error: "Failed to add job" });
  }
});

router.post("/search", async (req, res) => {
  try {
    const { title, description, topK } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: "Missing title or description" });
    }

    const matches = await findMatchingCandidates(title, description, topK || 5);
    res.json({ matches });
  } catch (error: any) {
    log(`❌ Error in job search route: ${error.message}`, "error");
    res.status(500).json({ error: "Failed to find matching candidates" });
  }
});

export default router;
