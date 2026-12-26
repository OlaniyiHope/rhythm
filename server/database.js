import { createClient } from "@libsql/client";
import { pathToFileURL } from "node:url";
export const db = createClient({
  url: pathToFileURL(process.env.INBOX || "inbox.sqlite").href,
});
await db.execute(
  "CREATE TABLE IF NOT EXISTS messages (received TEXT DEFAULT CURRENT_TIMESTAMP,name TEXT,email TEXT,message TEXT)",
);
await db.execute(
  "CREATE TABLE IF NOT EXISTS subscribers(email TEXT PRIMARY KEY, joined TEXT DEFAULT CURRENT_TIMESTAMP)",
);
