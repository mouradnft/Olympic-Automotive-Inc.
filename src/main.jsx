import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const rootElement = document.getElementById("root");

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

if (typeof window !== "undefined" && !window.__analyticsHookAttached) {
  window.__analyticsHookAttached = true;
  document.addEventListener("click", (event) => {
    const target = event.target.closest?.("[data-analytics]");
    if (!target) return;
    const eventName = target.getAttribute("data-analytics");
    if (!eventName) return;
    if (typeof window.plausible === "function") {
      window.plausible(eventName, {
        props: { label: target.textContent?.trim() ?? "" },
      });
    }
  });
}
