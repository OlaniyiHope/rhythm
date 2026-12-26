import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/dm-serif-display/latin-400.css";
import "@fontsource-variable/dm-sans";
import "@fontsource/lora/latin-400.css";
import "./styles/site.css";
import Header, { Logo } from "./components/Header";
import Contact from "./pages/Contact";
import Book from "./pages/Book";
import Reader from "./pages/Reader";
import Info from "./pages/Info";
import Feed from "./pages/Feed";
import { posts, topics } from "./data/posts";
const path = location.pathname.replace(/\/$/, "") || "/";
const page = { "/hope": "/rhythms", "/craft": "/poetry" }[path] || path;
const q = new URLSearchParams(location.search).get("q")?.trim() || "";
const post = posts.find((p) => p.href === page);
const feed = [
  "/",
  "/saved",
  "/search",
  "/poetry",
  ...Object.keys(topics).map((c) => "/" + c.toLowerCase()),
].includes(page);
document.title =
  (post?.title || page.slice(1) || "Latest") + " | Rhythms of Hope";
createRoot(document.getElementById("root")).render(
  <>
    <Header page={page} q={q} />
    <main className="wrap">
      {post ? (
        <Reader post={post} />
      ) : feed ? (
        <Feed page={page} q={q} />
      ) : page === "/contact" ? (
        <Contact />
      ) : ["/books", "/collection"].includes(page) ? (
        <Book />
      ) : (
        <Info page={page} />
      )}
    </main>
    <footer>
      <div className="wrap">
        <Logo />
        <a href="/about">About the author</a>
        <a href="/services">Services</a>
        <a href="/contact">Contact</a>
        <span>© 2026 Adelani Festus Olaniyi</span>
      </div>
    </footer>
  </>,
);
