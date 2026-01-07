import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🔥 ABSOLUTE PATH TO .env
const envPath = path.join(__dirname, "../.env");

console.log("🔍 Looking for .env at:", envPath);
console.log("📁 .env exists?", fs.existsSync(envPath));

// FORCE LOAD .env
dotenv.config({ path: envPath });

// PROOF LOG (THIS MUST PRINT VALUES)
console.log("🔥 ENV LOADED:", {
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASS: process.env.SMTP_PASS ? "LOADED" : "MISSING",
});

import app from "./app.js";

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
