import React from "react";
import { useParams } from "react-router-dom";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { api } from "../services/api";
import { author, art } from "../services/library";
import { useLibrary } from "../context/Library";
import BookmarkButton from "../components/BookmarkButton";
export default function Reader() {
  const { get, children, limit, picks, refresh } = useLibrary();
  const x = get(useParams().id);
  if (!x)
    return (
      <p>
        Page unavailable. <a href="#home">Return home</a>
      </p>
    );
  let book = x.book ? get(x.book) : x,
    arr = children(book.id),
    idx = arr.indexOf(x);
  return (
    <article>
      <a href={x.book ? "#" + book.id : x.kind === "Blog" ? "#blog" : "#books"}>
        ← {x.book ? book.title : x.kind === "Blog" ? "Blog" : "Books"}
      </a>
      <div className="row">
        <small>
          {x.kind} {idx >= 0 && " · " + (idx + 1) + " of " + arr.length}
        </small>
        {<BookmarkButton work={x} />}
      </div>
      <h1>{x.title}</h1>By {author}
      <img src={art(x.image)} />
      {x.locked ? (
        <>
          <h2>
            <LockKeyhole /> Subscriber poem
          </h2>
          {limit > picks.length ? (
            <button
              className="cta"
              onClick={async () => {
                if (
                  confirm(
                    "Use one selection for " + book.title + " until renewal?",
                  )
                ) {
                  await api("pick", { id: book.id });
                  refresh();
                }
              }}
            >
              Unlock this book ({limit - picks.length} left)
            </button>
          ) : limit ? (
            <p>All selections used. Choose again next period.</p>
          ) : (
            <a href="#subscribe" className="cta">
              See subscriptions →
            </a>
          )}
        </>
      ) : (
        <div className="verse">{x.body}</div>
      )}
      {x.kind === "Book"
        ? arr.map((y) => (
            <a className="line" key={y.id} href={"#" + y.id}>
              {y.title}
              {y.locked ? <LockKeyhole /> : <ArrowRight />}
            </a>
          ))
        : idx >= 0 && (
            <div className="row">
              {idx > 0 && <a href={"#" + arr[idx - 1].id}>← Previous</a>}
              {arr[idx + 1] && <a href={"#" + arr[idx + 1].id}>Next poem →</a>}
            </div>
          )}
    </article>
  );
}
