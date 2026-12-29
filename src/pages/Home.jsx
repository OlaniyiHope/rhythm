import React from "react";
import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { author, art } from "../services/library";
import { useLibrary } from "../context/Library";
import WorkGrid from "../components/WorkGrid";
import BookmarkButton from "../components/BookmarkButton";
import ReadLink from "../components/ReadLink";
export default function Home() {
  const { books, blogs, poems, children } = useLibrary();
  const [slide, change] = useState(0);
  const featured = books.map((b) => children(b.id)[0]).filter(Boolean),
    p = featured[slide % featured.length];
  return (
    <>
      {p && (
        <div className="hero">
          <a className="picture" href={"#" + p.id}>
            <img src={art(p.image)} alt={p.title} />
          </a>
          <div className="intro">
            <small>
              <i /> Featured poem
            </small>
            <h1>
              <a href={"#" + p.id}>{p.title}</a>
            </h1>
            <div className="by">By {author}</div>
            <div className="excerpt">
              {p.body?.split("\n").slice(0, 3).join("\n")}
            </div>
            <div className="actions">
              {<ReadLink work={p} />}
              {<BookmarkButton work={p} />}
            </div>
          </div>
        </div>
      )}
      {p && (
        <div className="carousel">
          <button
            aria-label="Previous feature"
            onClick={() =>
              change((slide + featured.length - 1) % featured.length)
            }
          >
            <ChevronLeft />
          </button>
          {featured.map((x, i) => (
            <button
              key={x.id}
              aria-label={"Feature " + (i + 1)}
              className={x === p ? "dot active" : "dot"}
              onClick={() => change(i)}
            />
          ))}
          <button
            aria-label="Next feature"
            onClick={() => change((slide + 1) % featured.length)}
          >
            <ChevronRight />
          </button>
        </div>
      )}
      <div className="row section">
        <h2>From the collection</h2>
        <a href="#poems">
          View all poems <ArrowRight />
        </a>
      </div>
      <WorkGrid
        items={[
          ...featured.filter((x) => x !== p),
          ...poems.filter((x) => !featured.includes(x)),
        ].slice(0, 3)}
      />
      {blogs.length > 0 && (
        <>
          <h2>Latest on the blog</h2>
          {<WorkGrid items={blogs.slice(0, 3)} />}
        </>
      )}
      <h2>Books</h2>
      {<WorkGrid items={books} />}
    </>
  );
}
