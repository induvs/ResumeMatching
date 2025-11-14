import { typeDefs } from "../src/graphql/schema";

describe("GraphQL Schema", () => {
  test("schema loads", () => {
    expect(typeof typeDefs).toBe("string");
    expect(typeDefs.length).toBeGreaterThan(20);
  });
});

