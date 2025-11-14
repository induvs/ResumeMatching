// jest.mock("../src/config/db", () => {
//   return {
//     pool: { query: jest.fn() }
//   };
// });

// import { generateEmbedding } from "src/utils/embeddings";
// import { pool } from "../src/config/db";
// import * as service from "../src/services/matchingService";

// const mockQuery = pool.query as jest.Mock;

// describe("matchingService", () => {
//   beforeEach(() => {
//     mockQuery.mockReset();
//   });

//   const mockRows = [
//     { id: 1, name: "John", similarity: 0.9 },
//     { id: 2, name: "Jane", similarity: 0.8 },
//   ];

//   test("findMatchingCandidates returns transformed rows", async () => {
//     mockQuery.mockResolvedValue({ rows: mockRows });

//     const res = await service.findMatchingCandidates("Node.js dev");

//     expect(generateEmbedding).toHaveBeenCalled();
//     expect(mockQuery).toHaveBeenCalled();
//     expect(res).toEqual([
//       { id: 1, name: "John", similarity: 0.9 },
//       { id: 2, name: "Jane", similarity: 0.8 },
//     ]);
//   });

//   test("findMatchingJobs returns transformed rows", async () => {
//     mockQuery.mockResolvedValue({
//       rows: [
//         { id: 1, title: "Backend Dev", similarity: 0.88 },
//       ],
//     });

//     const res = await service.findMatchingJobs("React dev");

//     expect(generateEmbedding).toHaveBeenCalled();
//     expect(mockQuery).toHaveBeenCalled();

//     expect(res).toEqual([
//       { id: 1, title: "Backend Dev", similarity: 0.88 },
//     ]);
//   });
// });
