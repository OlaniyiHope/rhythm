// Plain text stories use a title line, a category line and an illustration number.
const files = import.meta.glob("../posts/*.txt", {
  query: "?raw",
  import: "default",
  eager: true,
});
export const stories = Object.entries(files)
  .sort(([a], [b]) => b.localeCompare(a))
  .map(([file, text]) => {
    const slug = file.split("/").pop().slice(0, -4);
    const [title, category, image, ...body] = text.trim().split(/\r?\n/);
    return {
      id: slug,
      href: "/post/" + slug,
      title,
      category,
      image,
      lines: body
        .join("\n")
        .trim()
        .split(/\n\s*\n/),
    };
  });
