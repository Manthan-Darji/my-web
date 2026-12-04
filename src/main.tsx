import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const el = document.getElementById("root")!;
// When the HTML was pre-rendered on the server, hydrate it instead of
// re-rendering from scratch, so the server content stays in place.
if (el.hasChildNodes()) {
  hydrateRoot(el, <App />);
} else {
  createRoot(el).render(<App />);
}
