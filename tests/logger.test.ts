import { log } from "../src/utils/logger";

describe("logger", () => {
  test("log does not throw", () => {
    expect(() => log("hello", "info")).not.toThrow();
  });
});
