# Rhythms of Hope

Extract the project. In its folder run `npm ci` and `npm run dev`. Open http://localhost:5173. Tested with Node.js 20.19.5 on Linux. Use a maintained Node.js release such as 24 for production.

## Adding poems
In src/data/content.json append an entry to the chosen book’s poems array. Use a unique numeric id above 1000, title, part and lines (one string per line, with "" for a stanza break). Add author for guest works. Rebuild after editing.

## Publishing prose
Create a UTF-8 plain text file in src/posts, for example 2026-12-26-first-post.txt. Use lowercase letters, digits and hyphens for the file name. Files sort by name in descending order and appear before the featured manuscript selections. The first three lines specify the title, category and illustration number. Separate paragraphs with blank lines.

```text
My first reflection
Rhythms
5

First paragraph.

Second paragraph.
```

Choose Tattoos, Rhythms, Odes or Webs. Choose an illustration number from 1 through 9 or put another numbered WebP in public/art. The post URL will be /post/2026-12-26-first-post. Restart development if needed. Rebuild and redeploy to publish. No browser admin account is required.

## Project guide
- src/main.jsx selects pages by URL.
- src/pages contains feed, article reader, collection, information and contact pages.
- src/components contains the header, featured carousel, sidebar and bookmark control.
- src/data/content.json holds the original manuscript content. src/data/posts.js controls theme assignments, image choices, feed order and editor picks. The order of the manuscript selections is editorial. No individual publication dates were supplied.
- src/styles/site.css controls layout, typography, motion and mobile breakpoints.
- server.js handles Vite development, production routing and form submissions. server/ contains SQLite and owner commands.

## Hosting and privacy
Run `npm run build` then `npm start` on a Node host with persistent disk. Keep development private. Set PORT if needed. Configure HTTPS, abuse protection and a privacy notice before public launch. Set INBOX to the absolute path of a private SQLite file outside the served folders. Default is inbox.sqlite in the project root. Back up this file. Keep an existing inbox by using the same database path.

Use `npm run inbox` and `npm run subscribers` with the same INBOX setting to view contact messages and newsletter signups privately. Email delivery is not configured. Before sending newsletters connect a mailing service and set up consent confirmation and unsubscribe handling. Reading lists stay in the reader’s browser.
