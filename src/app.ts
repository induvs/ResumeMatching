import express from "express";
import jobRoutes from "./routes/jobRoutes";
import candidateRoutes from "./routes/candidateRoutes";

const app = express();

app.use(express.json());

app.use("/api/jobs", jobRoutes);
app.use("/api/candidates", candidateRoutes);

export default app;
