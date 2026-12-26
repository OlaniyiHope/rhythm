import React, { useState, useRef } from "react";
import { Search, Bookmark, Mail, X, ChevronDown, House } from "lucide-react";
import { topics } from "../data/posts";
export function Logo() {
  return (
    <a className="logo" href="/">
      <svg viewBox="0 0 56 48" width="49" aria-hidden="true">
        <g stroke="#e38046" strokeWidth="2.2" strokeLinecap="round">
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d="M28 2v6"
              transform={"rotate(" + (i - 4) * 19 + " 28 24)"}
            />
          ))}
        </g>
        <circle cx="28" cy="24" r="12" fill="#ef9051" />
        <path
          fill="currentColor"
          stroke="white"
          strokeWidth="1.5"
          d="M28 45Q18 36 1 36V18Q21 18 28 30Q35 18 55 18V36Q38 36 28 45M28 44Q22 29 7 26M28 44Q34 29 49 26"
        />
      </svg>
      Rhythms <i>of</i> Hope
    </a>
  );
}
export default function Header({ page, q }) {
  const dialog = useRef(),
    [msg, set] = useState("");
  async function subscribe(e) {
    e.preventDefault();
    set("Saving…");
    try {
      const r = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: e.target.email.value }),
      });
      if (r.status !== 201) throw Error();
      set("You’re on the list.");
    } catch {
      set("Please check your email and try again.");
    }
  }
  return (
    <header>
      <div className="wrap mast">
        <Logo />
        <form className="search" action="/search">
          <button aria-label="Search">
            <Search size={19} />
          </button>
          <input
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Search poems, stories, and more..."
            required
          />
        </form>
        <a className="saved" href="/saved" aria-label="Saved posts">
          <Bookmark size={19} />
          <span>Saved</span>
        </a>
        <button className="btn" onClick={() => dialog.current.showModal()}>
          <Mail size={17} />
          Subscribe
        </button>
      </div>
      <div className="bar">
        <nav className="wrap">
          {["Latest", "Poetry", ...Object.keys(topics), "Books"].map((c, i) => {
            const url = i ? "/" + c.toLowerCase() : "/";
            return (
              <a
                key={c}
                aria-current={page === url ? "page" : undefined}
                href={url}
              >
                {!i && <House size={16} />}
                {c}
              </a>
            );
          })}
          <details>
            <summary>
              More <ChevronDown size={15} />
            </summary>
            <div>
              {["About", "Services", "Contact", "Collection"].map((c) => (
                <a key={c} href={"/" + c.toLowerCase()}>
                  {c}
                </a>
              ))}
            </div>
          </details>
        </nav>
      </div>
      <dialog ref={dialog}>
        <button aria-label="Close" onClick={() => dialog.current.close()}>
          <X />
        </button>
        <h2>Letters from Rhythms of Hope</h2>
        <p>Join the email list for new poems and reflections.</p>
        {msg !== "You’re on the list." && (
          <form onSubmit={subscribe}>
            <input
              type="email"
              name="email"
              required
              placeholder="Email address"
            />
            <button className="btn" disabled={msg === "Saving…"}>
              Subscribe
            </button>
          </form>
        )}
        <p role="status">{msg}</p>
      </dialog>
    </header>
  );
}
