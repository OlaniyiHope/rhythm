import React from "react";
import { ArrowRight } from "lucide-react";
import { api } from "../services/api";
import { go, signin } from "../services/library";
import { useLibrary } from "../context/Library";
export default function Subscriptions() {
  const d = useLibrary();
  const { books, admin, email, limit, picks } = d;
  return (
    <>
      <h1>Reading subscriptions</h1>
      <p>
        Read the first poem in each book free. Choose your books each billing
        period and read them in full until the period ends.
      </p>
      <p>
        {books.length} books available now. Selections stay fixed until renewal.
      </p>
      {limit > 0 && (
        <h3>
          {picks.length} of {limit} selected ·{" "}
          <a href="#books">Browse books →</a>
        </h3>
      )}
      {d.customer && (
        <button className="cta" onClick={() => api("portal")}>
          Manage billing
        </button>
      )}
      {!d.paid && (
        <div className="plans">
          {[1, 5].map((n) => (
            <section key={n}>
              <h2>{n === 1 ? "One book" : "Five books"}</h2>
              <p>
                {d.prices?.[n] || "Contact the editor for pricing and access."}
              </p>
              <button
                className="cta"
                onClick={() =>
                  !email
                    ? signin()
                    : d.billing && !admin
                      ? api("checkout", { limit: n })
                      : go("contact")
                }
              >
                {!email
                  ? "Sign in to continue"
                  : d.billing && !admin
                    ? "Subscribe"
                    : "Contact editor"}{" "}
                <ArrowRight />
              </button>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
