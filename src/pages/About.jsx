import React from "react";
import { author } from "../services/library";
import { useLibrary } from "../context/Library";
export default function About() {
  const d = useLibrary();
  return (
    <article>
      <small>About the author</small>
      <h1>{author}</h1>
      {d.bio.map((t) => (
        <p key={t}>{t}</p>
      ))}
    </article>
  );
}
