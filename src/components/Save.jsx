import React, { useState } from "react";
import { Bookmark } from "lucide-react";
import { saved } from "../data/posts";
export default function Save({ id, refresh }) {
  const [on, set] = useState(saved().includes(id));
  function toggle() {
    localStorage.setItem(
      "saved",
      JSON.stringify(on ? saved().filter((x) => x !== id) : [...saved(), id]),
    );
    set(!on);
    refresh?.();
  }
  return (
    <button
      className="save"
      onClick={toggle}
      aria-label={on ? "Remove bookmark" : "Save post"}
      aria-pressed={on}
    >
      <Bookmark size={18} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
