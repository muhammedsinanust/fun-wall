const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/*
API 1 – health / fun api
*/
app.get("/api/hello", (req, res) => {
  res.json({
    message: "Welcome to the Fun Wall API 🎉"
  });
});

/*
API 2 – get all messages
*/
app.get("/api/messages", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM messages ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/*
API 3 – add a new message (used by the form)
*/
app.post("/api/messages", async (req, res) => {
  const { name, message, mood } = req.body;

  if (!name || !message || !mood) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO messages (name, message, mood) VALUES (?, ?, ?)",
      [name, message, mood]
    );

    res.json({
      id: result.insertId,
      name,
      message,
      mood
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Backend running on http://localhost:3000");
});