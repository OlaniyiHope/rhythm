import { stories } from "./stories";
import { books, bio } from "./content.json";
export { books, bio };
export const author = "Adelani Festus Olaniyi";
export const topics = Object.fromEntries(books.map(b => [b.category, b.title]));
export const collection = books.flatMap((book, index) =>
  book.poems.map((p, i) => ({
    ...p, category: book.category, book: book.title,
    image: (i * 5 + [1,5,2,7][index]) % 9 + 1,
    href: "/poem/" + p.id,
  }))
);
export const picked = books.map(b => collection.find(p => p.category === b.category));
export const posts = [...stories, ...picked, ...collection.filter(p => !picked.includes(p))];
export const time = (p) =>
  Math.ceil(p.lines.join(" ").split(/\s+/).length / 170) + " min read";
export const image = (p) => "/art/" + p.image + ".webp";
export const saved = () => JSON.parse(localStorage.getItem("saved") || "[]");
