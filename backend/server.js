import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import hnRoutes from "./routes/hnRoutes.js";

dotenv.config({ path: "./.env" });

const app = express();

app.use(express.json());
app.use(cors());

// Test routes
app.get("/", (req, res) => {
  res.send("NewsApp Backend running...");
});
app.get("/testdb", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ error: "Database connection failed" });
  }
});

// API routes
app.use("/auth", authRoutes);
app.use("/articles", articleRoutes);
app.use("/hn", hnRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
