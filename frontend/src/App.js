import React, { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");
  const [dbTime, setDbTime] = useState("");

  const BACKEND_URL = "http://localhost:5000";

  useEffect(() => {
    fetch(`${BACKEND_URL}/`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Backend not reachable"));

    fetch(`${BACKEND_URL}/api/test-db`)
      .then((res) => res.json())
      .then((data) => setDbTime(data.time.now))
      .catch(() => setDbTime("DB error"));
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>MERN + PostgreSQL + Docker</h1>

      <h2>Backend Status:</h2>
      <p>{message}</p>

      <h2>Database Time:</h2>
      <p>{dbTime}</p>
    </div>
  );
}

export default App;
