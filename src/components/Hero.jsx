import React, { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { books } from "../data/posts";
const slides = books.map(b => [
  "Featured collection", b.title,
  b.poems.length + " poems · " + b.poems[0].part,
  "Explore collection", "/collection?book=" + b.category, b.image,
]);
export default function Hero() {
  const [n, go] = useState(0),
    [tag, title, desc, button, url, img] = slides[n];
  return (
    <section
      className={"hero slide" + n}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--turn",
            ((e.clientX - r.left) / r.width - 0.5) * 5 + "deg",
          );
        }
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--turn")}
    >
      <img key={img} src={"/art/" + img + ".webp"} alt="" />
      <div className="copy" aria-live="polite">
        <small>
          <Sparkles size={16} />
          {tag}
        </small>
        <h1>{title}</h1>
        <p>{desc}</p>
        <a className="btn" href={url}>
          {button}
          <ArrowRight size={18} />
        </a>
      </div>
      <div className="dots">
        {slides.map((s, i) => (
          <button
            key={i}
            aria-label={s[1]}
            aria-pressed={n === i}
            onClick={() => go(i)}
          />
        ))}
      </div>
      <div className="arrows">
        {[ChevronLeft, ChevronRight].map((Icon, i) => (
          <button
            key={i}
            aria-label={i ? "Next feature" : "Previous feature"}
            onClick={() => go((n + (i ? 1 : -1) + slides.length) % slides.length)}
          >
            <Icon size={19} />
          </button>
        ))}
      </div>
    </section>
  );
}
