export const typeDefs = `#graphql

  type MutationResponse {
    success: Boolean!
    message: String!
  }

  type Candidate {
    id: ID!
    name: String!
    skills: [String]
    resumeText: String
  }

  type Job {
    id: ID!
    title: String!
    description: String!
  }

  type MatchResult {
    id: ID!
    title: String
    name: String
    similarity: Float!
  }

  type Query {
    getCandidates: [Candidate]
    getJobs: [Job]

    findMatchingCandidates(jobDescription: String!): [MatchResult]
    findMatchingJobs(candidateProfile: String!): [MatchResult]   # ← NEW
  }

  type Mutation {
    addCandidate(name: String!, skills: [String]!, resumeText: String!): MutationResponse
    addJob(title: String!, description: String!): MutationResponse
  }
`;
