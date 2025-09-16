import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

// --- Google OAuth endpoints placeholder (Gmail + Calendar) ---
app.get("/google/callback", (req, res) => {
  res.send("<p>Google connected 🎉 You can close this window.</p>");
});

// --- Serve frontend ---
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");
app.use(express.static(publicDir));
app.get("*", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log("Server running on " + port));
