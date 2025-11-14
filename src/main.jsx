import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // Import global styles
import App from "./App.jsx"; // Import the main App component

// Render the root React application
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* StrictMode helps identify potential problems in an application */}
    <App />
  </StrictMode>
);
