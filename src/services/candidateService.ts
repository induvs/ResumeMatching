import { pool } from "../config/db";
import { generateEmbedding } from "../utils/embeddings";
import { log } from "../utils/logger";

function toPgVector(arr: number[]): string {
    return JSON.stringify(arr); // returns "[0, -0.82, -0.93, ...]"
}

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
        log(`Generating embedding for candidate: "${name}"`, "info");

        const embedding = await generateEmbedding(textToEmbed);
        if (!Array.isArray(embedding)) throw new Error("Embedding must be an array");

        log(
            `📥 Inserting candidate "${name}" (embedding length: ${embedding.length})`,
            "info"
        );

        await pool.query(
            `INSERT INTO candidates (name, skills, resume_text, embedding)
   VALUES ($1, $2, $3, $4::vector)`,
            [name, skillsStr, resumeText, toPgVector(embedding)]
        );


        log(`✅ Candidate ${name} added successfully`, "info");
    } catch (error: any) {
        log(`❌ Error adding candidate: ${error.message}`, "error");
        throw error;
    }
}

export async function findMatchingJobs(
  name: string,
  skills: string[],
  resumeText: string,
  topK = 5
): Promise<any[]> {
  try {
    const profileText = `${name} ${skills.join(", ")} ${resumeText}`;
    log(`Generating embedding for candidate: "${name}"`, "info");

    const candidateEmbedding = await generateEmbedding(profileText);
    if (!Array.isArray(candidateEmbedding)) throw new Error("Embedding must be an array");

    const query = `
      SELECT id, title, description,
             1 - (embedding <=> $1::vector) AS similarity
      FROM jobs
      ORDER BY embedding <=> $1::vector
      LIMIT $2;
    `;

    const result = await pool.query(query, [JSON.stringify(candidateEmbedding), topK]);
    log(`✅ Found ${result.rows.length} matching jobs`, "info");

    return result.rows;
  } catch (error: any) {
    log(`❌ Error finding matching jobs: ${error.message}`, "error");
    throw error;
  }
}
