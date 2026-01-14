const btn = document.getElementById("btn");
const statusEl = document.getElementById("status");
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");

// For Docker Compose later, the frontend container will call the backend container by service name.
// But for now (running locally), we'll default to localhost.
// We'll keep it configurable via query param or global constant.
const API_BASE_URL = "http://localhost:3001";

async function getQuote() {
  btn.disabled = true;
  statusEl.textContent = "Loading...";
  authorEl.textContent = "";

  try {
    const res = await fetch(`${API_BASE_URL}/api/quote`, {
      method: "GET",
      headers: { "Accept": "application/json" },
    });

    if (!res.ok) {
      throw new Error(`Server returned ${res.status}`);
    }

    const data = await res.json();

    // Expecting: { text: string, author?: string }
    quoteEl.textContent = data.text ?? "No quote received.";
    authorEl.textContent = data.author ? `— ${data.author}` : "";
    statusEl.textContent = "";
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}`;
    quoteEl.textContent = "Could not load quote.";
  } finally {
    btn.disabled = false;
  }
}

btn.addEventListener("click", getQuote);
