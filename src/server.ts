import dotenv from "dotenv";
import app from "./app";
import { pool } from "./config/db";

dotenv.config();

const PORT = process.env.PORT || 3000;

pool.connect()
  .then(() => {
    app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
  })
  .catch((err: any) => {
    console.error("❌ Database connection failed", err);
    process.exit(1);
  });
