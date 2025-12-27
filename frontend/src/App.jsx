import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial", maxWidth: "800px" }}>
      <h1>CipherSQLStudio</h1>

      <textarea
        rows="6"
        style={{ width: "100%", fontSize: "14px" }}
        placeholder="Write your SQL query here..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <br />
      <br />

      <button
  onClick={async () => {
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://localhost:5000/execute-query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("Backend server not reachable");
    }
  }}
  style={{ padding: "10px 20px", cursor: "pointer" }}
>
  Run Query
</button>

      <br />
      <br />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <pre style={{ background: "#f4f4f4", padding: "10px" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default App;
