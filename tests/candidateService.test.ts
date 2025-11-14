// jest.mock("../src/config/db", () => {
//   return {
//     pool: { query: jest.fn() }
//   };
// });

// import { pool } from "../src/config/db";
// import * as service from "../src/services/candidateService";

// const mockQuery = pool.query as jest.Mock;

// describe("candidateService", () => {
//   test("addCandidate runs insert query", async () => {
//     mockQuery.mockResolvedValue({ rows: [{ id: 1 }] });

//     const result = await service.addCandidate(
//       "Jane",
//       ["MongoDB", "ExpressJS", "Angular"],
//       "Experienced MEAN stack developer"
//     );

//     expect(mockQuery).toHaveBeenCalled();
//     expect(result).toEqual({ id: 1 });
//   });
// });
