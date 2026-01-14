const express = require("express");
const cors = require("cors");

const app = express();

// Frontend will run on a different port, so we enable CORS for dev simplicity
app.use(cors());
app.use(express.json());

const PORT = 3000;

const answers = [
  "Так",
  "Ні",
  "Безперечно",
  "Запитай пізніше",
  "Ймовірно",
  "Сумнівно",
  "Можливо",
  "Не зараз"
];

function getRandomAnswer() {
  const idx = Math.floor(Math.random() * answers.length);
  return answers[idx];
}

// Simple health endpoint (useful later in Docker Compose)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Main endpoint for the frontend
app.get("/api/predict", (req, res) => {
  const answer = getRandomAnswer();
  res.status(200).json({ answer });
});


app.listen(PORT, () => {
  console.log(`Magic server running on http://localhost:${PORT}`);
});