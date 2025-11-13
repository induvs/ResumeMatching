import { pool } from "../config/db";
import { generateEmbedding } from "../utils/embeddings";

function toPgVector(arr: number[]): string {
  return `[${arr.join(",")}]`;
}

export async function findMatchingCandidates(jobDescription: string) {
  const embed = await generateEmbedding(jobDescription);
  const vector = toPgVector(embed);

  const result = await pool.query(
    `SELECT id, name, 1 - (embedding <=> $1::vector) AS similarity
     FROM candidates
     ORDER BY embedding <=> $1::vector
     LIMIT 5`,
    [vector]
  );

  return result.rows.map((row: any) => ({
    id: row.id,
    name: row.name,
    similarity: Number(row.similarity),
  }));
}

export async function findMatchingJobs(candidateProfile: string) {
  const embed = await generateEmbedding(candidateProfile);
  const vector = toPgVector(embed);

  const result = await pool.query(
    `SELECT id, title, 1 - (embedding <=> $1::vector) AS similarity
     FROM jobs
     ORDER BY embedding <=> $1::vector
     LIMIT 5`,
    [vector]
  );

  return result.rows.map((row: any) => ({
    id: row.id,
    title: row.title,
    similarity: Number(row.similarity),
  }));
}
