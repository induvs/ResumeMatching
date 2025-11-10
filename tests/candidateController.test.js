import request from "supertest";
import app from "../src/app";
describe("Candidate API", () => {
    it("should return 200 for GET /api/candidates", async () => {
        const res = await request(app).get("/api/candidates");
        expect(res.statusCode).toBe(200);
    });
});
