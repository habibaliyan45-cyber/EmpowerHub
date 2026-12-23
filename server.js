"use strict";

const dotenv = require("dotenv");
const fs = require("node:fs");
const path = require("node:path");
const express = require("express");
const cors = require("cors");
const {
  ChatServiceError,
  generateChatReply,
  getHealthStatus
} = require("./lib/chat-service");

const ENV_FILE_PATH = path.resolve(__dirname, ".env");
let lastEnvMtimeMs = -1;

function syncDotEnv() {
  try {
    const stat = fs.statSync(ENV_FILE_PATH);
    if (stat.mtimeMs !== lastEnvMtimeMs) {
      dotenv.config({ path: ENV_FILE_PATH, override: true });
      lastEnvMtimeMs = stat.mtimeMs;
    }
  } catch (error) {
    if (error && error.code !== "ENOENT") {
      console.warn("Unable to read .env file:", error.message);
    }
  }
}

syncDotEnv();

function isAllowedOrigin(origin, allowedOriginsEnv) {
  if (!origin || origin === "null") {
    return true;
  }
  if (/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(origin)) {
    return true;
  }
  if (allowedOriginsEnv) {
    const allowed = allowedOriginsEnv
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    if (allowed.includes(origin)) {
      return true;
    }
  }
  return false;
}

function createApp(options = {}) {
  const env = options.env || process.env;
  const fetchFn = options.fetchFn || globalThis.fetch;
  const app = express();

  const corsOptions = {
    origin(origin, callback) {
      if (isAllowedOrigin(origin, env.ALLOWED_ORIGINS)) {
        return callback(null, true);
      }
      return callback(new ChatServiceError(403, "Origin not allowed by CORS", "CORS_FORBIDDEN"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
  };

  app.use("/api", cors(corsOptions));
  app.options("/api/*", cors(corsOptions));
  app.use(express.json({ limit: "150kb" }));

  app.get("/api/health", (req, res) => {
    if (!options.env) syncDotEnv();
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json(getHealthStatus(env));
  });

  app.post("/api/chat", async (req, res) => {
    if (!options.env) syncDotEnv();
    res.setHeader("Cache-Control", "no-store");
    try {
      const result = await generateChatReply(req.body, { env, fetchFn });
      return res.status(200).json(result);
    } catch (error) {
      if (error instanceof ChatServiceError) {
        return res.status(error.status).json({
          error: error.message,
          ...(error.code ? { code: error.code } : {})
        });
      }
      console.error("Unexpected error in /api/chat:", error);
      return res.status(500).json({ error: "Internal server error", code: "SERVER_ERROR" });
    }
  });

  app.all("/api/chat", (req, res) => {
    res.setHeader("Allow", "POST, OPTIONS");
    res.status(405).json({ error: "Method not allowed", code: "METHOD_NOT_ALLOWED" });
  });

  // Never serve sensitive server files, dotfiles, or tests from static hosting
  const blockedPrefixes = [
    "/api",
    "/lib",
    "/node_modules",
    "/tests",
    "/.git",
    "/server.js",
    "/package.json",
    "/package-lock.json",
    "/run_local.py",
    "/START_EMPOWERHUB.bat"
  ];
  app.use((req, res, next) => {
    const reqPath = req.path || "/";
    if (
      reqPath.split("/").some((segment) => segment.startsWith(".") && segment !== "") ||
      blockedPrefixes.some((prefix) => reqPath === prefix || reqPath.startsWith(`${prefix}/`))
    ) {
      return res.status(404).send("Not found");
    }
    return next();
  });

  app.use(express.static(path.resolve(__dirname)));

  app.use((err, req, res, _next) => {
    if (err instanceof ChatServiceError) {
      return res.status(err.status).json({
        error: err.message,
        ...(err.code ? { code: err.code } : {})
      });
    }
    if (err && err.type === "entity.parse.failed") {
      return res.status(400).json({ error: "Invalid JSON body", code: "INVALID_REQUEST" });
    }
    if (err && err.type === "entity.too.large") {
      return res.status(413).json({ error: "Request body is too large", code: "INVALID_REQUEST" });
    }
    console.error("Unhandled server error:", err);
    return res.status(500).json({ error: "Internal server error", code: "SERVER_ERROR" });
  });

  return app;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || "127.0.0.1";
  const app = createApp();

  app.listen(port, host, () => {
    const health = getHealthStatus(process.env);
    console.log(`EmpowerHub server listening at http://${host}:${port}`);
    if (health.configured) {
      console.log(`AI provider active: ${health.provider} (${health.model})`);
    } else {
      console.warn(`AI provider warning: ${health.message}`);
    }
  });
}

module.exports = { createApp };
