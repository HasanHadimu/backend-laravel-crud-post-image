import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* browser router agar react router dom bisa di jalankan secara global */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
