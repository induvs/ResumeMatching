export const generateEmbedding = jest.fn(async () => {
  return Array(1536).fill(0.5); // deterministic mock
});
