import express from "express";
import cors from "cors";
import session from "express-session";
import pgSimple from "connect-pg-simple";
import sqlite3 from "connect-sqlite3";
import routes from "./routes/index.js";

const app = express();

// body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(
  cors({
    origin: (origin, callback) => {
      const defaultOrigin =
        process.env.FRONTEND_URL || "http://127.0.0.1:5173";
      const allowed = [defaultOrigin, "http://localhost:5173"];

      if (!origin) return callback(null, true);
      if (allowed.includes(origin)) return callback(null, true);

      return callback(new Error("CORS not allowed"));
    },
    credentials: true,
  })
);

// session store
const PGStore = pgSimple(session);
const SQLiteStore = sqlite3(session);

const sessionStore = process.env.DATABASE_URL
  ? new PGStore({ conString: process.env.DATABASE_URL })
  : new SQLiteStore({ db: "sessions.sqlite", dir: "./data" });

app.use(
  session({
    store: sessionStore,
    secret: process.env.SESSION_SECRET || "change-this-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    },
  })
);

// API logging + routes
app.use(
  "/api",
  (req, res, next) => {
    console.log(new Date().toISOString(), req.method, req.originalUrl);
    next();
  },
  routes
);

// static files
app.use("/media/resumes", express.static("media/resumes"));

// error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || "Server error" });
});

export default app; // ✅ REQUIRED
