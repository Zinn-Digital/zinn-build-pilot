// Small Express app: the Node half of the container hosting proof.
const express = require("express");

const VERSION = "preview131";
const app = express();
app.get("/", (_req, res) => {
  res.send(`<!doctype html><title>Node sample</title><h1>Node sample ${VERSION}</h1>`);
});
app.get("/health", (_req, res) => {
  res.json({ ok: true, app: "node", version: VERSION, runtime: process.version,
    greeting: process.env.GREETING || "" });
});
let last = null;
app.post("/hook", express.json({ limit: "64kb" }), (req, res) => {
  last = { at: new Date().toISOString(), headers: Object.keys(req.headers), body: req.body };
  res.json({ ok: true });
});
app.get("/hook", (_req, res) => res.json({ last }));
const server = app.listen(process.env.PORT || 8080, "0.0.0.0");
process.on("SIGTERM", () => server.close(() => process.exit(0)));
