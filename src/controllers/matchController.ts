import { findMatchingCandidates, findMatchingJobs } from "../services/matchingService";

export const matchController = {
  findMatchingCandidates: async (_: any, { jobDescription }: any) => {
    return await findMatchingCandidates(jobDescription);
  },

  findMatchingJobs: async (_: any, { candidateProfile }: any) => {
    return await findMatchingJobs(candidateProfile);
  },
};
