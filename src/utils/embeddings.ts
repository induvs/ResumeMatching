import OpenAI from "openai";
import dotenv from "dotenv";
import { log } from "./logger";

dotenv.config();

const isProd = process.env.NODE_ENV === "prod";
const openai = isProd ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateEmbedding(text: string): Promise<number[]> {
  if (!text?.trim()) throw new Error("Text is empty or undefined");

  // MOCK embeddings when in dev
  if (!isProd) {
    log("Using MOCK embeddings (DEV mode)", "info");

    const mockEmbedding = Array(1536)
      .fill(0)
      .map(() => Math.random() * 2 - 1);

    return mockEmbedding;
  }

  try {
    log(`Generating REAL embedding using OpenAI`, "info");

    const response = await openai!.embeddings.create({
      model: "text-embedding-3-small",
      input: text,
    });

    const embedding = response.data[0]?.embedding;

    if (!Array.isArray(embedding)) {
      throw new Error("Invalid embedding format received from OpenAI");
    }

    return embedding;
  } catch (error: any) {
    log(`Embedding error: ${error.message}`, "error");
    throw error;
  }
}

export function toPgVector(arr: number[]): string {
  return `[${arr.join(",")}]`;
}
