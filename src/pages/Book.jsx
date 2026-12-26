import React from "react";
import { books, author, collection } from "../data/posts";
export default function Book() {
  const selected = new URLSearchParams(location.search).get("book");
  const current = books.find(b => b.category === selected);
  return <section className="article">
    {current ? <a href="/books">← All books</a> : <h1>Books</h1>}
    {(current ? [current] : books).map(b => {
      const poems = collection.filter(p => p.category === b.category);
      const url = current ? poems[0].href : "/collection?book=" + b.category;
      return <section key={b.category}>
        <div className="shelf">
          <a className="book" href={url} style={{backgroundImage:
            'linear-gradient(#08192f, transparent 85%, #08192f), url(/art/'+b.image+'.webp)'}}>
            {b.title}<span>{author}</span>
          </a>
          <div><small>Poetry · {poems.length} poems</small>
            <h2>{b.title}</h2><p>{author}</p>
            <a className="btn" href={url}>{current ? "Start reading" : "Explore collection"} →</a>
          </div>
        </div>
        {current && poems.map((p,i) => <React.Fragment key={p.id}>
          {poems[i-1]?.part !== p.part && <h2>{p.part}</h2>}
          <a className="row" href={p.href}>{i+1}. {p.title}</a>
        </React.Fragment>)}
      </section>
    })}
  </section>
}
