import { db } from "./database.js";
for (const row of (
  await db.execute("SELECT * FROM subscribers ORDER BY joined DESC")
).rows)
  console.log(row);
db.close();
