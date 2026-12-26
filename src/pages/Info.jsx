import React from "react";
import { bio, author } from "../data/posts";
export default function Info({ page }) {
  return (
    <section className="article">
      {page === "/about" ? (
        <>
          <small>About the author</small>
          <h1>{author}</h1>
          {bio.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </>
      ) : page === "/services" ? (
        <>
          <h1>Invitations & enquiries</h1>
          <p>
            Contact {author} about poetry readings, literary discussions, church
            engagements or permission to reproduce a poem. For events, please
            include the date, venue and intended audience.
          </p>
        </>
      ) : (
        <>
          <h1>Page not found</h1>
          <a href="/">Return home</a>
        </>
      )}
      <p>
        <a className="btn" href="/contact">
          Contact the author
        </a>
      </p>
    </section>
  );
}
