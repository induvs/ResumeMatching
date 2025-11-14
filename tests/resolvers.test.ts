import { resolvers } from "../src/graphql/resolvers";
import matchCtrl, {
  findMatchingCandidates,
  findMatchingJobs
} from "../src/controllers/matchController";

jest.mock("src/controllers/matchController");

describe("GraphQL Resolvers", () => {
  test("findMatchingCandidates resolver works", async () => {
    (matchCtrl.findMatchingCandidates as jest.Mock).mockResolvedValue([{ id: 1 }]);

    const result = await resolvers.Query.findMatchingCandidates(null, {
      jobDescription: "Java Dev"
    });

    expect(result).toEqual([{ id: 1 }]);
  });

  test("findMatchingJobs resolver works", async () => {
    (matchCtrl.findMatchingJobs as jest.Mock).mockResolvedValue([{ id: 2 }]);

    const result = await resolvers.Query.findMatchingJobs(null, {
      candidateProfile: "Node Dev"
    });

    expect(result).toEqual([{ id: 2 }]);
  });
});
