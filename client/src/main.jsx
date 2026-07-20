import { setAuthToken } from "./api/index.js";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Load JWT token if present
const storedToken = localStorage.getItem("jwt");
if (storedToken) {
  setAuthToken(storedToken);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
