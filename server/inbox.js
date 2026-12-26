import { db } from "./database.js";
const { rows } = await db.execute(
  "SELECT * FROM messages ORDER BY received DESC",
);
for (const row of rows) console.log(row);
db.close();
