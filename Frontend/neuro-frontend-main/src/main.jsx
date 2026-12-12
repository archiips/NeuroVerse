import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";

const projectPath = import.meta.env.BASE_URL.slice(0, -1);
const pathname = window.location.pathname;
const basename =
  pathname === projectPath || pathname.startsWith(`${projectPath}/`)
    ? projectPath
    : "/";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router basename={basename}>
      <App />
    </Router>
  </StrictMode>
);
