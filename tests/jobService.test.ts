// jest.mock("../src/config/db", () => {
//   return {
//     pool: { query: jest.fn() }
//   };
// });

// import { pool } from "../src/config/db";
// import * as service from "../src/services/jobService";

// const mockQuery = pool.query as jest.Mock;

// describe("jobService", () => {
//   beforeEach(() => mockQuery.mockReset());

//   test("createJob inserts job", async () => {
//     mockQuery.mockResolvedValue({ rows: [{ id: 1 }] });

//     const res = await service.addJob("Tester", "Experienced Tester");

//     expect(mockQuery).toHaveBeenCalled();
//     expect(res).toEqual({ id: 1 });
//   });
// });
