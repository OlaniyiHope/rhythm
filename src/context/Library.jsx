import React, { createContext, useContext, useEffect, useState } from "react";
import { api } from "../services/api";
const Library = createContext(null);
export const useLibrary = () => useContext(Library);
export function LibraryProvider({ children: content }) {
  const [data, set] = useState(null),
    [saved, save] = useState(() => JSON.parse(localStorage.shelf || "[]"));
  const [error, setError] = useState("");
  async function refresh() {
    set(await api("state"));
    setError("");
  }
  useEffect(() => {
    refresh().catch((e) => setError(e.message));
  }, []);
  if (error)
    return (
      <main>
        {error}
        <button onClick={() => refresh().catch((e) => setError(e.message))}>
          Retry
        </button>
      </main>
    );
  if (!data) return <main>Opening the collection…</main>;
  const { works } = data;
  const books = works.filter((x) => x.kind === "Book"),
    poems = works.filter((x) => x.kind === "Poem"),
    blogs = works.filter((x) => x.kind === "Blog").reverse(),
    get = (id) => works.find((x) => x.id == id),
    children = (id) => poems.filter((x) => x.book === id);
  return (
    <Library.Provider
      value={{
        ...data,
        refresh,
        saved,
        save,
        books,
        poems,
        blogs,
        get,
        children,
      }}
    >
      {content}
    </Library.Provider>
  );
}
