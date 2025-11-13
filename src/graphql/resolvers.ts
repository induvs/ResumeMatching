import { candidateController } from "../controllers/candidateController";
import { jobController } from "../controllers/jobController";
import { matchController } from "../controllers/matchController";

export const resolvers = {
  Query: {
    getCandidates: candidateController.getCandidates,
    getJobs: jobController.getJobs,

    findMatchingCandidates: matchController.findMatchingCandidates,
    findMatchingJobs: matchController.findMatchingJobs,
  },

  Mutation: {
    addCandidate: candidateController.addCandidate,
    addJob: jobController.addJob,
  },
};
