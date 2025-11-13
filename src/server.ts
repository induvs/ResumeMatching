import { initDb } from "./db/init";
import { log } from "./utils/logger";
import { startServer } from "./app";

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    // Initialize DB tables
    await initDb();
    log("Database tables ensured", "info");

    const app = await startServer();

    app.listen(PORT, () => {
      log(`Server ready at http://localhost:${PORT}/graphql`, "info");
    });
  } catch (error: any) {
    log(`Failed to initialize server: ${error.message}`, "error");
    process.exit(1);
  }
})();
