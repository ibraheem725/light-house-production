import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { publicPlatformScript } from "./publicConfig";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";

async function startServer() {
  const app = express();
  const server = createServer(app);
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.get("/api/platform/config.js", (_req, res) => res.set("Cache-Control", "no-store").type("application/javascript").send(publicPlatformScript()));
  app.get("/manus-routes.json", (_req, res) => res.type("application/json").send(JSON.stringify({ routes: [{ path: "/", title: "The Lighthouse Productions" }] })));
  app.post("/api/inquiry", (req, res) => {
    const { name, email, details } = req.body ?? {};
    if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.includes("@") || typeof details !== "string" || !details.trim()) return res.status(400).json({ ok: false, message: "Name, email and project details are required." });
    console.log(`[Inquiry] ${name.trim()} <${email.trim()}>`, { ...req.body, receivedAt: new Date().toISOString() });
    return res.status(200).json({ ok: true, message: "Inquiry received." });
  });
  registerOAuthRoutes(app);
  app.use("/api/trpc", createExpressMiddleware({ router: appRouter, createContext }));
  if (process.env.NODE_ENV === "development") await setupVite(app, server); else serveStatic(app);
  const port = Number(process.env.PORT || "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
  server.on("error", error => { console.error("Server failed:", error.message); process.exit(1); });
  server.listen(port, "0.0.0.0", () => console.log(`Server listening on port ${port}`));
}
startServer().catch(error => { console.error(error); process.exit(1); });
