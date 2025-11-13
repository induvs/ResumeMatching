import { pool } from "../utils/db";
import { generateEmbedding, toPgVector } from "../utils/embeddings";
import { log } from "../utils/logger";

export async function addJob(title: string, description: string): Promise<void> {
  try {
    const textToEmbed = `${title} ${description}`;
    const embedding = await generateEmbedding(textToEmbed);

    await pool.query(
      `INSERT INTO jobs (title, description, embedding)
       VALUES ($1, $2, $3::vector)`,
      [title, description, toPgVector(embedding)]
    );

    log(`Job "${title}" added successfully`);
  } catch (error: any) {
    log(`Error adding job: ${error.message}`, "error");
    throw error;
  }
}
