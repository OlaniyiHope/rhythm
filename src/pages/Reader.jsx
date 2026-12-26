import React, { useState } from "react";
import { Link2, ArrowRight } from "lucide-react";
import { author, time, collection, image } from "../data/posts";
import Save from "../components/Save";
export default function Reader({ post: p }) {
  const [copied, set] = useState(false);
  const poems = collection.filter(item => item.category === p.category);
  const index = poems.indexOf(p);
  const previous = poems[index - 1];
  const next = poems[index + 1];
  const bookUrl = "/collection?book=" + p.category;
  return (
    <section className="article">
      <a className="label" href={"/" + p.category.toLowerCase()}>
        {p.book || p.category}
      </a>
      <h1>{p.title}</h1>
      <div className="meta">
        {p.author || author} · {time(p)}
        <Save id={p.id} />
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(location.href);
              set(true);
            } catch {
              prompt("Copy this link", location.href);
            }
          }}
        >
          <Link2 size={17} />
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
      <img src={image(p)} alt="" />
      {p.part && <a href={bookUrl}>{p.part}</a>}
      {p.part ? (
        <div className="verse">
          {p.lines.map((line, i) => (
            <div key={i}>{line || " "}</div>
          ))}
        </div>
      ) : (
        p.lines.map((l, i) => <p key={i}>{l}</p>)
      )}
      <div className="meta">
        {previous && <a href={previous.href}>← Previous</a>}
        <a href={p.part ? bookUrl : "/poetry"}>All poems</a>
        {p.part && next && <a href={next.href}>Next poem →</a>}
      </div>
    </section>
  );
}
