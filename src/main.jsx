import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/dm-sans";
import "./styles/style.css";
window.onunhandledrejection = (e) => alert(e.reason.message);

import { HashRouter } from "react-router-dom";
import { LibraryProvider } from "./context/Library.jsx";
import App from "./App.js";
createRoot(document.getElementById("root")).render(
  <HashRouter>
    <LibraryProvider>
      <App />
    </LibraryProvider>
  </HashRouter>,
);
