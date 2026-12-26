import React, { useState } from "react";
import { Mail } from "lucide-react";
export default function Contact() {
  const [status, set] = useState("");
  async function send(e) {
    e.preventDefault();
    set("Sending…");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      });
      if (res.status !== 201) throw Error();
      set("Received");
    } catch {
      set("Unable to submit. Check your details and try again.");
    }
  }
  return (
    <section className="article">
      <h1>Write to the author</h1>
      {status === "Received" ? (
        <p>Thank you. Your message has been received.</p>
      ) : (
        <form onSubmit={send}>
          Name
          <input aria-label="Name" required name="name" maxLength="120" />
          Email
          <input aria-label="Email" name="email" type="email" required />
          Message
          <textarea aria-label="Message" required name="message" rows="6" maxLength="4000" />
          <button className="btn" disabled={status === "Sending…"}>
            <Mail size={18} />
            Send message
          </button>
          {status}
        </form>
      )}
    </section>
  );
}
