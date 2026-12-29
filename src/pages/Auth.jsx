import React from "react";
import { useLocation } from "react-router-dom";
import { go } from "../services/library";
import { useLibrary } from "../context/Library";
import { form, mail } from "../components/Forms";
export default function Auth() {
  const { refresh } = useLibrary();
  const page = useLocation().pathname.slice(1);
  const reg = page === "register",
    ed = page === "editor";
  return (
    <article>
      <h1>{ed ? "Editor sign in" : reg ? "Create account" : "Sign in"}</h1>
      {form(
        reg ? "register" : "login",
        <>
          {ed ? <input type="hidden" name="email" value="@editor" /> : mail}
          <input
            name="password"
            type="password"
            placeholder="Password (10+ characters)"
            minLength={10}
            required
          />
        </>,
        reg ? "Register" : "Sign in",
        async () => {
          await refresh();
          go(ed ? "admin" : sessionStorage.back || "home");
          delete sessionStorage.back;
        },
      )}
      {!ed && (
        <a href={reg ? "#login" : "#register"}>
          {reg ? "Already registered? Sign in" : "Create a reader account"}
        </a>
      )}
    </article>
  );
}
