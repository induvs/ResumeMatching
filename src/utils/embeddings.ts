import OpenAI from "openai";
import { log } from "./logger";

const isProd = process.env.NODE_ENV === "prod";

// Initialize OpenAI only if in production mode
const openai = isProd
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function generateEmbedding(text: string): Promise<number[]> {
  if (!text?.trim()) throw new Error("Text is empty or undefined");

  if (!isProd) {
    // Mock 1536-dim embedding for local/dev/testing
    const mockEmbedding = Array(1536)
      .fill(0)
      .map(() => Math.random() * 2 - 1);

    log(`⚙️ Using MOCK embedding (length=${mockEmbedding.length})`, "info");
    return mockEmbedding;
  }

  try {
    log(`🔗 Generating REAL embedding using OpenAI`, "info");

    const response = await openai!.embeddings.create({
      model: "text-embedding-3-small",
      input: text,
    });

    const embedding = response.data[0].embedding;

    if (!embedding || !Array.isArray(embedding)) {
      throw new Error("Invalid embedding format received from OpenAI");
    }

    return embedding;
  } catch (error: any) {
    log(`❌ Failed to generate embedding: ${error.message}`, "error");
    throw error;
  }
}
