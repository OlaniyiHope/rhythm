import express from "express";
import { db } from "./server/database.js";
import { resolve } from "node:path";
const app = express();
app.post("/api/contact", express.json({ limit: "32kb" }), async (req, res) => {
  const { name, email, message } = req.body || {};
  if (
    ![name, email, message].every(
      (x) => typeof x === "string" && x.trim() && x.length <= 4000,
    ) ||
    !/^\S+@\S+\.\S+$/.test(email)
  )
    return res.sendStatus(400);
  await db.execute({
    sql: "INSERT INTO messages(name,email,message) VALUES(?,?,?)",
    args: [name, email, message],
  });
  res.sendStatus(201);
});
app.post("/api/subscribe", express.json({ limit: "2kb" }), async (req, res) => {
  const email = req.body?.email;
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^\S+@\S+\.\S+$/.test(email)
  )
    return res.sendStatus(400);
  await db.execute({
    sql: "INSERT OR IGNORE INTO subscribers(email) VALUES(?)",
    args: [email.toLowerCase()],
  });
  res.sendStatus(201);
});
if (process.argv.includes("--dev")) {
  const vite = await import("vite");
  app.use(
    (
      await vite.createServer({
        server: {
          middlewareMode: true,
          fs: { deny: ["**/*.sqlite*", "**/.env*", "**/.git/**"] },
        },
      })
    ).middlewares,
  );
} else {
  app.use(express.static("dist"));
  app.get("/{*path}", (_, res) => res.sendFile(resolve("dist/index.html")));
}
app.listen(process.env.PORT || 5173, "0.0.0.0", () =>
  console.log("Local: http://localhost:" + (process.env.PORT || 5173)),
);
