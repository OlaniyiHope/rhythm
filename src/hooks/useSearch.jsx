import React, { useState } from "react";
import { author } from "../services/library";
import { useLibrary } from "../context/Library";
export function useSearch() {
  const { get } = useLibrary();
  const [q, search] = useState("");
  const match = (x) =>
    [x.title, x.kind, get(x.book)?.title, author]
      .join(" ")
      .toLowerCase()
      .includes(q.toLowerCase());
  const input = (
    <input
      type="search"
      autoFocus
      placeholder="Search by title, book or author"
      value={q}
      onChange={(e) => search(e.target.value)}
    />
  );
  return { input, match };
}
