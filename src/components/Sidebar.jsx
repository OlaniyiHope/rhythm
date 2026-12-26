import React from "react";
import { Sparkles, Clock3 } from "lucide-react";
import { picked, image, time } from "../data/posts";
export default function Sidebar() {
  return (
    <aside>
      <h2>
        <Sparkles />
        Editor’s Picks
      </h2>
      {picked.map((p) => (
        <a key={p.id} href={p.href}>
          <img src={image(p)} alt="" />
          <div>
            <small>{p.category}</small>
            <h3>{p.title}</h3>
            <span>
              <Clock3 size={13} />
              {time(p)}
            </span>
          </div>
        </a>
      ))}
    </aside>
  );
}
