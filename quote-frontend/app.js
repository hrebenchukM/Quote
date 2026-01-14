const btn = document.getElementById("btn");
const statusEl = document.getElementById("status");
const quoteEl = document.getElementById("quote");

// For Docker Compose later, the frontend container will call the backend container by service name.
// But for now (running locally), we'll default to localhost.
// We'll keep it configurable via query param or global constant.
const API_BASE_URL = "http://localhost:3000";

async function getAnswer() {
  btn.disabled = true;
  statusEl.textContent = "Loading...";

  try {
    const res = await fetch(`${API_BASE_URL}/api/predict`, {
      method: "GET",
      headers: { "Accept": "application/json" },
    });

    if (!res.ok) {
      throw new Error(`Server returned ${res.status}`);
    }

    const data = await res.json();

    quoteEl.textContent = data.answer ?? "No answer received.";
    statusEl.textContent = "";
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}`;
    quoteEl.textContent = "Could not load answer.";
  } finally {
    btn.disabled = false;
  }
}

btn.addEventListener("click", getAnswer);