import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import gardenRoutes from "./routes/gardens.js";
import diagnosisRoutes from "./routes/diagnoses.js";
import chatRoutes from "./routes/chat.js";
import dashboardRoutes from "./routes/dashboard.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/gardens", gardenRoutes);
app.use("/api/diagnoses", diagnosisRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/api/test-db", async (req, res) => {
  try {
    const { pool } = await import("./config/db.js");
    const [rows] = await pool.query("SELECT 1 + 1 AS solution");
    res.json({ message: "Database connection successful", result: rows[0].solution });
  } catch (err) {
    console.error("Database connection failed:", err);
    res.status(500).json({ message: "Database connection failed", error: err.message });
  }
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Lỗi máy chủ nội bộ." });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 JackVision API running on http://0.0.0.0:${PORT}`);
  console.log(`📋 API health check: http://localhost:${PORT}/api/test-db`);
});
