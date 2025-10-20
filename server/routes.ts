import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { sites, events, successStories, featuredPrograms, announcements, contentSections } from "@shared/schema";
import { eq, and, desc, asc } from "drizzle-orm";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all active sites for showcase
  app.get("/api/sites", async (req, res) => {
    try {
      const allSites = await db
        .select()
        .from(sites)
        .where(eq(sites.active, true));

      res.json(allSites);
    } catch (error) {
      console.error("Error fetching sites:", error);
      res.status(500).json({ error: "Failed to fetch sites" });
    }
  });

  // Get site by subdomain
  app.get("/api/sites/:subdomain", async (req, res) => {
    try {
      const { subdomain } = req.params;
      const [site] = await db
        .select()
        .from(sites)
        .where(and(eq(sites.subdomain, subdomain), eq(sites.active, true)));

      if (!site) {
        return res.status(404).json({ error: "Site not found" });
      }

      res.json(site);
    } catch (error) {
      console.error("Error fetching site:", error);
      res.status(500).json({ error: "Failed to fetch site" });
    }
  });

  // Get events for a site
  app.get("/api/sites/:id/events", async (req, res) => {
    try {
      const { id } = req.params;
      const siteEvents = await db
        .select()
        .from(events)
        .where(and(eq(events.siteId, id), eq(events.published, true)))
        .orderBy(desc(events.startDate));

      res.json(siteEvents);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  // Get success stories for a site
  app.get("/api/sites/:id/success-stories", async (req, res) => {
    try {
      const { id } = req.params;
      const stories = await db
        .select()
        .from(successStories)
        .where(and(eq(successStories.siteId, id), eq(successStories.published, true)))
        .orderBy(desc(successStories.year));

      res.json(stories);
    } catch (error) {
      console.error("Error fetching success stories:", error);
      res.status(500).json({ error: "Failed to fetch success stories" });
    }
  });

  // Get featured programs for a site
  app.get("/api/sites/:id/featured-programs", async (req, res) => {
    try {
      const { id } = req.params;
      const programs = await db
        .select()
        .from(featuredPrograms)
        .where(and(eq(featuredPrograms.siteId, id), eq(featuredPrograms.published, true)))
        .orderBy(asc(featuredPrograms.displayOrder));

      res.json(programs);
    } catch (error) {
      console.error("Error fetching featured programs:", error);
      res.status(500).json({ error: "Failed to fetch featured programs" });
    }
  });

  // Get announcements for a site
  app.get("/api/sites/:id/announcements", async (req, res) => {
    try {
      const { id } = req.params;
      const siteAnnouncements = await db
        .select()
        .from(announcements)
        .where(and(eq(announcements.siteId, id), eq(announcements.published, true)))
        .orderBy(desc(announcements.createdAt))
        .limit(3);

      res.json(siteAnnouncements);
    } catch (error) {
      console.error("Error fetching announcements:", error);
      res.status(500).json({ error: "Failed to fetch announcements" });
    }
  });

  // Get content sections for a site
  app.get("/api/sites/:id/content-sections", async (req, res) => {
    try {
      const { id } = req.params;
      const sections = await db
        .select()
        .from(contentSections)
        .where(and(eq(contentSections.siteId, id), eq(contentSections.published, true)))
        .orderBy(asc(contentSections.displayOrder));

      res.json(sections);
    } catch (error) {
      console.error("Error fetching content sections:", error);
      res.status(500).json({ error: "Failed to fetch content sections" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
