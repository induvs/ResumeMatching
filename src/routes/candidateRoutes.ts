import express, { Request, Response } from "express";
import { addCandidate, findMatchingJobs } from "../services/candidateService";
import { log } from "../utils/logger";

const router = express.Router();

// POST /api/candidates - Add a new candidate
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, skills, resumeText } = req.body;
    await addCandidate(name, skills, resumeText);
    res.status(201).json({ message: "Candidate added successfully" });
  } catch (error: any) {
    console.error("❌ Error adding candidate:", error.message);
    res.status(500).json({ error: "Failed to add candidate" });
  }
});

router.post("/match", async (req, res) => {
  try {
    const { name, skills, resumeText, topK } = req.body;

    if (!name || !skills || !resumeText) {
      return res.status(400).json({ error: "Missing name, skills, or resumeText" });
    }

    const matches = await findMatchingJobs(name, skills, resumeText, topK || 5);
    res.json({ matches });
  } catch (error: any) {
    log(`❌ Error in candidate match route: ${error.message}`, "error");
    res.status(500).json({ error: "Failed to find matching jobs" });
  }
});

export default router;
