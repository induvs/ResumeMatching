import * as service from "../src/services/matchingService";
import { findMatchingCandidates, findMatchingJobs } from "../src/controllers/matchController";

jest.mock("src/services/matchingService");

describe("matchController", () => {
  test("findMatchingCandidates calls service", async () => {
    (service.findMatchingCandidates as jest.Mock).mockResolvedValue([{ id: 1 }]);

    const res = await findMatchingCandidates(null, { jobDescription: "Node Dev" });

    expect(service.findMatchingCandidates).toHaveBeenCalledWith("Node Dev");
    expect(res).toEqual([{ id: 1 }]);
  });

  test("findMatchingJobs calls service", async () => {
    (service.findMatchingJobs as jest.Mock).mockResolvedValue([{ id: 2 }]);

    const res = await findMatchingJobs(null, { candidateProfile: "React Dev" });

    expect(service.findMatchingJobs).toHaveBeenCalledWith("React Dev");
    expect(res).toEqual([{ id: 2 }]);
  });
});
