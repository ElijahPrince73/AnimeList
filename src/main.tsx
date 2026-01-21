import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Router from "./Router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="w-full mx-auto px-4">
      <Router />
    </div>
  </StrictMode>,
);
