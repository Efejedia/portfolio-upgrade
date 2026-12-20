import { createRoot } from "react-dom/client";
import "./index.css";   // your original style.css, unchanged
import "./inline.css";  // the <style> block from your original index.html
import "./extra.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(<App />);
