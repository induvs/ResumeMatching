module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  forceExit: true,
  clearMocks: true,
  restoreMocks: true,
  resetMocks: true,
  moduleNameMapper: {
    "^src/(.*)$": "<rootDir>/src/$1"
  }
};
