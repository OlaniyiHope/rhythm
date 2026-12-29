import React from "react";
import { author } from "../services/library";
import { form, mail } from "../components/Forms";
export default function Footer() {
  return (
    <footer>
      <h2>Letters from Rhythms of Hope</h2>
      {form("newsletter", mail, "Join newsletter")}
      <div className="row">
        © {author}
        <a href="#editor">Editor sign in</a>
      </div>
    </footer>
  );
}
