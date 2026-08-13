import React from "react";
import { createRoot } from "react-dom/client";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

function mount(id: string, Component: React.FC<{ source?: string }>) {
  const el = document.getElementById(id);
  if (el) {
    const root = createRoot(el);
    root.render(<Component source="embed" />);
  }
}

// Mount immediately if DOM is ready, otherwise wait
function init() {
  mount("shared-navbar", Navbar);
  mount("shared-footer", Footer);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
