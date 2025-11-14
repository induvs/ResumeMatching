import { toPgVector } from "../src/utils/embeddings";

describe("embeddings utils", () => {
  test("toPgVector formats correctly", () => {
    expect(toPgVector([1, 2, 3])).toBe("[1,2,3]");
  });
});
