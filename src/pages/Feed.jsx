import React, { useState } from "react";
import { Grid2x2, List, Clock3 } from "lucide-react";
import { posts, image, time, saved, collection } from "../data/posts";
import Hero from "../components/Hero";
import Sidebar from "../components/Sidebar";
import Save from "../components/Save";
export default function Feed({ page, q }) {
  const [count, limit] = useState(8),
    [list, toggle] = useState(localStorage.layout === "list"),
    [ids, update] = useState(saved);
  const category = page.slice(1),
    title =
      {
        "/": "Latest Poems",
        "/saved": "Saved Posts",
        "/search": "Search results for “" + q + "”",
      }[page] || category[0].toUpperCase() + category.slice(1);
  const items =
    page === "/"
      ? posts
      : page === "/saved"
        ? posts.filter((p) => ids.includes(p.id))
        : page === "/search"
          ? posts.filter((p) =>
              [p.title, p.book, p.author, p.category, ...p.lines]
                .join(" ")
                .toLowerCase()
                .includes(q.toLowerCase()),
            )
          : page === "/poetry"
            ? collection
            : posts.filter((p) => p.category === title);
  return (
    <>
      {page === "/" && <Hero />}
      <div className="columns">
        <section>
          <div className="heading">
            <h2>{title}</h2>
            <div>
              {[Grid2x2, List].map((Icon, i) => (
                <button
                  key={i}
                  aria-pressed={list === !!i}
                  aria-label={i ? "List view" : "Grid view"}
                  onClick={() => {
                    localStorage.layout = i ? "list" : "grid";
                    toggle(!!i);
                  }}
                >
                  <Icon size={19} />
                </button>
              ))}
            </div>
          </div>
          {!items.length && (
            <p>
              {page === "/saved"
                ? "Bookmark a post to keep it here on this device."
                : "No matches. Try another title or phrase."}
            </p>
          )}
          <div className={list ? "cards list" : "cards"}>
            {items.slice(0, count).map((p) => (
              <article key={p.id}>
                <Save id={p.id} refresh={() => update(saved())} />
                <a href={p.href}>
                  <div className="thumb">
                    <img src={image(p)} alt="" />
                    <small>{p.category}</small>
                  </div>
                  <div className="body">
                    <span>
                      <Clock3 size={14} />
                      {time(p)} · {p.part ? "Poetry" : "Prose"}
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.lines.join(" ").slice(0, 180)}…</p>
                  </div>
                </a>
              </article>
            ))}
          </div>
          {count < items.length && (
            <button className="btn more" onClick={() => limit(count + 8)}>
              Load more
            </button>
          )}
        </section>
        <Sidebar />
      </div>
    </>
  );
}
