import { ArrowRight } from "lucide-react";
import React from "react";
import { api } from "../services/api";
export const form = (a, content, label, fn) => (
  <form
    key={a}
    onSubmit={async (e) => {
      e.preventDefault();
      let f = e.currentTarget;
      let b = Object.fromEntries(new FormData(f));
      await api(a, b);
      f.reset();
      if (fn) fn();
      else alert("Thank you. Your details have been received.");
    }}
  >
    {content}
    <button className="cta">
      {label}
      <ArrowRight />
    </button>
  </form>
);
export const mail = (
  <input name="email" type="email" placeholder="Email address" required />
);
