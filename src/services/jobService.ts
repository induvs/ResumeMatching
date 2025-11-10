import { pool } from "../config/db";
import { generateEmbedding } from "../utils/embeddings";
import { log } from "../utils/logger";

/**
 * Add a new job posting and store its embedding.
 */
export async function addJob(title: string, description: string): Promise<void> {
  log(`Generating embedding for job: "${title}"`);
  const embedding = await generateEmbedding(`${title} ${description}`);

  try {
    if (!Array.isArray(embedding)) throw new Error("Embedding must be an array");
    log(`Embedding generated with length ${embedding.length}`, "info");

    // Create proper vector literal (comma-separated, wrapped in [])
    const vectorString = "[" + embedding.join(", ") + "]";

    // Inline vector into SQL query
    const query = `
      INSERT INTO jobs (title, description, embedding)
      VALUES ($1, $2, '${vectorString}'::vector)
    `;

    await pool.query(query, [title, description]);

    log(`✅ Job "${title}" successfully added to database`, "info");
  } catch (error: any) {
    log(`❌ Error adding job: ${error.message}`, "error");
    throw error;
  }
}


export async function findMatchingCandidates(
  jobTitle: string,
  jobDescription: string,
  topK = 5
): Promise<any[]> {
  try {
    const textToEmbed = `${jobTitle} ${jobDescription}`;
    log(`Generating embedding for job: "${jobTitle}"`, "info");

    const jobEmbedding = await generateEmbedding(textToEmbed);
    if (!Array.isArray(jobEmbedding)) throw new Error("Embedding must be an array");

    // Build query
    const query = `
      SELECT 
        id,
        name,
        skills,
        resume_text,
        1 - (embedding <=> $1::vector) AS similarity
      FROM candidates
      ORDER BY embedding <=> $1::vector
      LIMIT $2;
    `;

    const result = await pool.query(query, [JSON.stringify(jobEmbedding), topK]);

    log(`✅ Found ${result.rows.length} matching candidates`, "info");
    return result.rows;
  } catch (error: any) {
    log(`❌ Error finding matches: ${error.message}`, "error");
    throw error;
  }
}
