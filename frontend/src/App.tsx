import { useEffect, useState } from "react";

interface HealthResponse {
  status: string;
}

export default function App() {
  const [status, setStatus] = useState<string>("loading...");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json() as Promise<HealthResponse>)
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("unreachable"));
  }, []);

  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Self-Driving RC Car</h1>
      <p>Backend status: {status}</p>
    </main>
  );
}
