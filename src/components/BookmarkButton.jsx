import React from "react";
import { Bookmark } from "lucide-react";
import { useLibrary } from "../context/Library";
export default function BookmarkButton({ work: x }) {
  const { saved, save } = useLibrary();
  return (
    <button
      className="mark"
      aria-label="Bookmark"
      aria-pressed={saved.includes(x.id)}
      onClick={() => {
        const arr = saved.includes(x.id)
          ? saved.filter((i) => i !== x.id)
          : [...saved, x.id];
        save(arr);
        localStorage.shelf = JSON.stringify(arr);
      }}
    >
      <Bookmark fill={saved.includes(x.id) ? "currentColor" : "none"} />
    </button>
  );
}
