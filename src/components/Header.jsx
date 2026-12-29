import React from "react";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Search, Moon, Sun, Bookmark } from "lucide-react";
import { api } from "../services/api";
import { signin } from "../services/library";
import { useLibrary } from "../context/Library";
export default function Header() {
  const { email, admin } = useLibrary();
  const page = useLocation().pathname.slice(1) || "home";
  const [dark, theme] = useState(localStorage.dark === "true");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.dark = dark;
  }, [dark]);
  const nav = ["Home", "Poems", "Books", "Blog", "About", "Contact"];
  return (
    <header>
      <div className="bar">
        <div className="actions">
          <a href="#search" aria-label="Search">
            <Search />
            <span>Search</span>
          </a>
          <button aria-label="Change theme" onClick={() => theme(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
        <a className="brand" href="#home">
          <svg
            viewBox="0 0 64 54"
            width="55"
            fill="none"
            stroke="var(--red)"
            strokeWidth="2.5"
          >
            {Array.from({ length: 13 }, (_, i) => (
              <path
                key={i}
                d="M32 3V15"
                transform={"rotate(" + (i - 6) * 14 + " 32 32)"}
              />
            ))}
            <path fill="var(--red)" d="M18 32a14 14 0 0 1 28 0Z" />
            <path d="M2 36Q17 34 32 41Q47 34 62 36M5 41Q17 40 32 47Q47 40 59 41M9 46Q19 46 32 52Q45 46 55 46" />
          </svg>
          Rhythms <em>of</em> Hope
        </a>
        <div className="actions">
          {email ? (
            <button
              onClick={async () => {
                await api("logout");
                location.replace("/");
                location.reload();
              }}
            >
              Sign out
            </button>
          ) : (
            <button onClick={signin}>Sign in</button>
          )}
          <a className="cta" href={admin ? "#admin" : "#subscribe"}>
            {admin ? "Dashboard" : "Subscribe"}
          </a>
        </div>
      </div>
      <nav>
        {nav.map((n) => (
          <a
            key={n}
            className={page === n.toLowerCase() ? "current" : ""}
            href={"#" + n.toLowerCase()}
          >
            {n}
          </a>
        ))}
        <a href="#saved">
          <Bookmark size={16} />
          Saved
        </a>
      </nav>
    </header>
  );
}
