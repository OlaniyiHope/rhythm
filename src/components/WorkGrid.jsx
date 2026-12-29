import React from "react";
import { LockKeyhole } from "lucide-react";
import { author, art } from "../services/library";
import { useLibrary } from "../context/Library";
import BookmarkButton from "../components/BookmarkButton";
export default function WorkGrid({ items: arr }) {
  const { children, get } = useLibrary();
  return arr.length ? (
    <div className="grid">
      {arr.map((x) => (
        <section key={x.id}>
          <a href={"#" + x.id}>
            <img src={art(x.image)} />
          </a>
          <div className="row">
            <small>
              {x.kind} {x.locked && <LockKeyhole size={14} />}
            </small>
            {<BookmarkButton work={x} />}
          </div>
          <h3>
            <a href={"#" + x.id}>{x.title}</a>
          </h3>
          {x.kind === "Book"
            ? children(x.id).length + " poems"
            : get(x.book)?.title || author}
        </section>
      ))}
    </div>
  ) : (
    <p>No entries here yet.</p>
  );
}
