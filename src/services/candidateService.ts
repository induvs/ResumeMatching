import { pool } from "../utils/db";
import { generateEmbedding, toPgVector } from "../utils/embeddings";
import { log } from "../utils/logger";

export async function addCandidate(
  name: string,
  skills: string | string[],
  resumeText: string
): Promise<void> {
  try {
    const skillsStr = Array.isArray(skills)
      ? skills.join(", ")
      : skills.split(/[,;]+/).map(s => s.trim()).filter(Boolean).join(", ");

    const textToEmbed = `${name} ${skillsStr} ${resumeText}`;
    const embedding = await generateEmbedding(textToEmbed);

    await pool.query(
      `INSERT INTO candidates (name, skills, resume_text, embedding)
       VALUES ($1, $2, $3, $4::vector)`,
      [name, skillsStr, resumeText, toPgVector(embedding)]
    );

    log(`Candidate ${name} added successfully`);
  } catch (error: any) {
    log(`Error adding candidate: ${error.message}`, "error");
    throw error;
  }
}
