import { useState } from "react";

import "./App.css";

const LAMBDA_URL =
  "https://k008ygacq8.execute-api.eu-north-1.amazonaws.com/default/helloLambda";

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch(LAMBDA_URL, { method: "GET" });

      const contentType = res.headers.get("content-type") || "";

      let body: string;
      if (contentType.includes("application/json")) {
        const json = await res.json();
        body = JSON.stringify(json, null, 2);
      } else {
        body = await res.text();
      }

      if (!res.ok) {
        setError(`HTTP ${res.status}: ${body}`);
      } else {
        setResult(body);
      }
    } catch (err: any) {
      setError(err?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="App">
      <button onClick={handleClick} disabled={loading}>
        {loading ? "Skickar..." : "Anropa Lambda"}
      </button>

      {error && (
        <div style={{ marginTop: 12, color: "#a00" }}>
          <strong>Fel:</strong>
          <pre>{error}</pre>
          <p>
            Om du får ett CORS-fel: kontrollera att din Lambda/API Gateway
            tillåter anrop från din webbplats (Origin).
          </p>
        </div>
      )}

      {result && (
        <div style={{ marginTop: 12 }}>
          <strong>Svar:</strong>
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
