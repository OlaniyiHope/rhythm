import React from "react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useLibrary } from "../context/Library";
import { useSearch } from "../hooks/useSearch";
import WorkGrid from "../components/WorkGrid";
export default function Collection() {
  const page = useLocation().pathname.slice(1);
  const { books, poems, blogs, works, saved, get } = useLibrary();
  const { input, match } = useSearch();
  const [filter, setFilter] = useState("All");
  return (
    <>
      <h1>{page[0].toUpperCase() + page.slice(1)}</h1>
      {page === "search" && input}
      {page === "poems" && (
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All books</option>
          {books.map((x) => (
            <option key={x.id} value={x.id}>
              {x.title}
            </option>
          ))}
        </select>
      )}
      <WorkGrid
        items={
          page === "books"
            ? books
            : page === "poems"
              ? poems.filter((x) => filter === "All" || x.book == filter)
              : page === "blog"
                ? blogs
                : page === "saved"
                  ? saved.map(get).filter(Boolean)
                  : works.filter(match)
        }
      />
    </>
  );
}
