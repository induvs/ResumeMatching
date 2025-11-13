import { addCandidate } from "../services/candidateService";
import { log } from "../utils/logger";

export const candidateController = {
  addCandidate: async (
    _: any,
    args: { name: string; skills: string[]; resumeText: string }
  ) => {
    try {
      await addCandidate(args.name, args.skills, args.resumeText);
      return { success: true, message: `Candidate ${args.name} added successfully` };
    } catch (error: any) {
      log(`Error adding candidate: ${error.message}`, "error");
      return { success: false, message: error.message };
    }
  },

  getCandidates: async () => {
    const result = await import("../config/db").then(({ pool }) =>
      pool.query("SELECT id, name, skills, resume_text FROM candidates")
    );
    return result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      skills: row.skills ? row.skills.split(",").map((s: string) => s.trim()) : [],
      resumeText: row.resume_text,
    }));
  },
};
