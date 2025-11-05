import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve static HTML files from /static directory
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const staticPath = path.resolve(__dirname, "..", "static");
  
  // Serve static assets (CSS, JS, images, etc.)
  app.use(express.static(staticPath));
  
  // Serve static HTML pages
  app.get("/", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });
  
  app.get("/blog", (_req, res) => {
    res.sendFile(path.join(staticPath, "blog.html"));
  });
  
  app.get("/blog.html", (_req, res) => {
    res.sendFile(path.join(staticPath, "blog.html"));
  });
  
  app.get("/contact", (_req, res) => {
    res.sendFile(path.join(staticPath, "contact.html"));
  });
  
  app.get("/contact.html", (_req, res) => {
    res.sendFile(path.join(staticPath, "contact.html"));
  });
  
  app.get("/posts/:slug", (req, res) => {
    const { slug } = req.params;
    const htmlFile = slug.endsWith('.html') ? slug : `${slug}.html`;
    res.sendFile(path.join(staticPath, "posts", htmlFile));
  });

  const httpServer = createServer(app);

  return httpServer;
}
