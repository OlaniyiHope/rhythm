import React from "react";
import { form, mail } from "../components/Forms";
export default function Contact() {
  return (
    <article>
      <h1>Contact</h1>
      {form(
        "message",
        <>
          <input required name="name" placeholder="Name" />
          {mail}
          <textarea
            required
            rows="6"
            name="message"
            placeholder="Your message"
          />
        </>,
        "Send message",
      )}
    </article>
  );
}
