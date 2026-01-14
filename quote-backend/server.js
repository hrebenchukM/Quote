const express = require("express");
const cors = require("cors");

const app = express();

// Frontend will run on a different port, so we enable CORS for dev simplicity
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

const quotes = [
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "Programs must be written for people to read.", author: "Harold Abelson" },
  { text: "Premature optimization is the root of all evil.", author: "Donald Knuth" },
  { text: "Good code is its own best documentation.", author: "Steve McConnell" }
];

function getRandomQuote() {
  const idx = Math.floor(Math.random() * quotes.length);
  return quotes[idx];
}

// Simple health endpoint (useful later in Docker Compose)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Main endpoint for the frontend
app.get("/api/quote", (req, res) => {
  const quote = getRandomQuote();
  res.status(200).json(quote);
});

app.listen(PORT, () => {
  console.log(`Quote server running on http://localhost:${PORT}`);
});
