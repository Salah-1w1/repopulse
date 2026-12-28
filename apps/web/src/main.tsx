import React from "react";
import { createRoot } from "react-dom/client";
function App() {
  return (
    <main>
      <h1>RepoPulse</h1>
      <p>Workflow insights skeleton</p>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
