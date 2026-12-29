import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./styles/preloader.css";
import "./styles/base.css";
import "./styles/exhibitions.css";
import "./styles/studio-theme.css";
import "./styles/contact-modal.css";

import App from "./App.jsx";

createRoot(document.getElementById("react-root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
