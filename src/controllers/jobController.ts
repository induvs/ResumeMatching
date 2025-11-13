import { addJob } from "../services/jobService";
import { log } from "../utils/logger";
import { pool } from "../config/db";

export const jobController = {
  addJob: async (_: any, args: { title: string; description: string }) => {
    try {
      await addJob(args.title, args.description);
      return { success: true, message: `Job ${args.title} added successfully` };
    } catch (error: any) {
      log(`Error adding job: ${error.message}`, "error");
      return { success: false, message: error.message };
    }
  },

  getJobs: async () => {
    const result = await pool.query("SELECT id, title, description FROM jobs");
    return result.rows;
  },
};
