import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./App.css";

// Gắn ứng dụng React vào phần tử root trong index.html.
createRoot(document.getElementById("root")).render(<App />);
