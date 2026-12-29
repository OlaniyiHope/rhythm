import React from "react";
import { useState } from "react";
import { api } from "../services/api";
import { art } from "../services/library";
import { useLibrary } from "../context/Library";
import { useSearch } from "../hooks/useSearch";
import { form, mail } from "../components/Forms";
export default function Dashboard() {
  const d = useLibrary();
  const { admin, works, books, refresh } = d;
  const { input, match } = useSearch();
  const blank = {
    title: "",
    body: "",
    kind: "Blog",
    image: 5,
    book: 0,
    live: false,
  };
  const [edit, setEdit] = useState(blank);
  return admin ? (
    <>
      <h1>Editor dashboard</h1>
      <div className="panel">
        <div>
          <h2>{edit.id ? "Edit" : "New"} entry</h2>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await api("save", edit);
              setEdit(blank);
              await refresh();
              alert("Saved");
            }}
          >
            <select
              disabled={!!edit.id}
              value={edit.kind}
              onChange={(e) => setEdit({ ...edit, kind: e.target.value })}
            >
              {["Blog", "Poem", "Book"].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            <input
              required
              placeholder="Title"
              value={edit.title}
              onChange={(e) => setEdit({ ...edit, title: e.target.value })}
            />
            {edit.kind === "Poem" && (
              <select
                value={edit.book}
                onChange={(e) => setEdit({ ...edit, book: +e.target.value })}
              >
                <option value="0">Standalone · free</option>
                {books.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.title}
                  </option>
                ))}
              </select>
            )}
            <textarea
              rows="10"
              placeholder="Text or book introduction"
              value={edit.body}
              onChange={(e) => setEdit({ ...edit, body: e.target.value })}
            />
            <div className="thumbs">
              {Array.from({ length: 9 }, (_, i) => (
                <button
                  type="button"
                  key={i}
                  aria-label={"Artwork " + (i + 1)}
                  onClick={() => setEdit({ ...edit, image: i + 1 })}
                >
                  <img
                    style={{ opacity: edit.image === i + 1 ? 1 : 0.4 }}
                    src={art(i + 1)}
                  />
                </button>
              ))}
            </div>
            <label>
              <input
                type="checkbox"
                checked={!!edit.live}
                onChange={(e) => setEdit({ ...edit, live: e.target.checked })}
              />{" "}
              Published
            </label>
            <button className="cta">Save entry</button>
            <button type="button" onClick={() => setEdit(blank)}>
              Clear editor
            </button>
          </form>
        </div>
        <div>
          <h2>Library</h2>
          {input}
          <div className="scroll">
            {[...works]
              .reverse()
              .filter(match)
              .map((x) => (
                <button
                  className="line"
                  key={x.id}
                  onClick={() => {
                    setEdit(x);
                    scrollTo(0, 100);
                  }}
                >
                  {x.title} · {x.kind} {!x.live && "(draft)"}
                </button>
              ))}
          </div>
        </div>
      </div>
      <h2>Manual access · 30 days</h2>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          let b = Object.fromEntries(new FormData(e.target));
          await api("grant", { ...b, limit: +b.limit });
          alert("Access updated");
        }}
      >
        {mail}
        <select name="limit">
          <option value="1">One book</option>
          <option value="5">Five books</option>
          <option value="0">Revoke manual grant</option>
        </select>
        <button className="cta">Update access</button>
      </form>
      <h2>Inbox</h2>
      {d.messages.map((m, i) => (
        <p key={i}>
          {m.name} · {m.email} · {m.received}
          <br />
          {m.message}
        </p>
      ))}
      <h2>Newsletter</h2>
      {d.list.map((x) => (
        <p key={x.email}>{x.email}</p>
      ))}
    </>
  ) : (
    <a href="#editor">Editor sign in →</a>
  );
}
