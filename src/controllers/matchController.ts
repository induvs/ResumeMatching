import { findMatchingCandidates as svcFind, findMatchingJobs as svcJobs } from "../services/matchingService";

export const findMatchingCandidates = async (_: any, args: any) => {
  return svcFind(args.jobDescription);
};

export const findMatchingJobs = async (_: any, args: any) => {
  return svcJobs(args.candidateProfile);
};

export default {
  findMatchingCandidates,
  findMatchingJobs
};
