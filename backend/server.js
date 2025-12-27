const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ message: "Server is running" });
});

app.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});app.post("/execute-query", async (req, res) => {
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ error: "SQL query is required" });
  }

  // Basic safety check
  const forbidden = ["drop", "delete", "truncate"];
  const lowerQuery = query.toLowerCase();

  for (let word of forbidden) {
    if (lowerQuery.includes(word)) {
      return res
        .status(403)
        .json({ error: "Dangerous SQL operations are not allowed" });
    }
  }

  try {
    const result = await pool.query(query);
    res.json({
      success: true,
      rows: result.rows,
      rowCount: result.rowCount,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});