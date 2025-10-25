import type { Express, RequestHandler } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { sites, events, successStories, featuredPrograms, announcements, contentSections, insertFeaturedProgramSchema, insertAnnouncementSchema, insertContentSectionSchema, insertEventSchema, insertSuccessStorySchema } from "@shared/schema";
import { eq, and, desc, asc } from "drizzle-orm";
import { setupAuth, isAuthenticated } from "./replitAuth";

// Middleware to check if user has access to a specific site
const hasSiteAccess: RequestHandler = async (req, res, next) => {
  try {
    const user = req.user as any;
    const userId = user?.claims?.sub;
    
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const userData = await storage.getUser(userId);
    
    if (!userData) {
      return res.status(401).json({ error: "User not found" });
    }

    // Akkedis admins can access all sites (accept both "admin" and "akkedis_admin")
    if (userData.role === "admin" || userData.role === "akkedis_admin") {
      return next();
    }

    // Client users can only access their assigned site
    const { siteId } = req.params;
    if (userData.siteId !== siteId) {
      return res.status(403).json({ error: "Forbidden: You don't have access to this site" });
    }

    next();
  } catch (error) {
    console.error("Error checking site access:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup Replit Auth
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Update user's site assignment (admin only)
  app.post('/api/auth/user/site', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { siteId, targetUserId } = req.body;
      
      // Get the current user's data
      const currentUser = await storage.getUser(userId);
      
      if (!currentUser) {
        return res.status(404).json({ error: "User not found" });
      }

      // Only admins can change site assignments (accept both "admin" and "akkedis_admin")
      if (currentUser.role !== "admin" && currentUser.role !== "akkedis_admin") {
        return res.status(403).json({ error: "Only administrators can change site assignments" });
      }

      // Validate the target site exists
      const [site] = await db.select().from(sites).where(eq(sites.id, siteId));
      if (!site) {
        return res.status(404).json({ error: "Site not found" });
      }
      
      // Update the target user's site (or current user if no targetUserId provided)
      const userToUpdate = targetUserId || userId;
      const user = await storage.updateUserSite(userToUpdate, siteId);
      
      if (!user) {
        return res.status(404).json({ error: "Target user not found" });
      }
      
      res.json(user);
    } catch (error) {
      console.error("Error updating user site:", error);
      res.status(500).json({ error: "Failed to update user site" });
    }
  });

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

  // ====== PROTECTED ADMIN ENDPOINTS ======

  // Featured Programs Management
  app.get("/api/admin/:siteId/featured-programs", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const programs = await storage.getFeaturedPrograms(siteId);
      res.json(programs);
    } catch (error) {
      console.error("Error fetching featured programs:", error);
      res.status(500).json({ error: "Failed to fetch featured programs" });
    }
  });

  app.post("/api/admin/:siteId/featured-programs", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const validatedData = insertFeaturedProgramSchema.parse({ ...req.body, siteId });
      const program = await storage.createFeaturedProgram(validatedData);
      res.json(program);
    } catch (error) {
      console.error("Error creating featured program:", error);
      res.status(500).json({ error: "Failed to create featured program" });
    }
  });

  app.patch("/api/admin/:siteId/featured-programs/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      const program = await storage.updateFeaturedProgram(id, req.body);
      res.json(program);
    } catch (error) {
      console.error("Error updating featured program:", error);
      res.status(500).json({ error: "Failed to update featured program" });
    }
  });

  app.delete("/api/admin/:siteId/featured-programs/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteFeaturedProgram(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting featured program:", error);
      res.status(500).json({ error: "Failed to delete featured program" });
    }
  });

  // Announcements Management
  app.get("/api/admin/:siteId/announcements", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const siteAnnouncements = await storage.getAnnouncements(siteId);
      res.json(siteAnnouncements);
    } catch (error) {
      console.error("Error fetching announcements:", error);
      res.status(500).json({ error: "Failed to fetch announcements" });
    }
  });

  app.post("/api/admin/:siteId/announcements", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const validatedData = insertAnnouncementSchema.parse({ ...req.body, siteId });
      const announcement = await storage.createAnnouncement(validatedData);
      res.json(announcement);
    } catch (error) {
      console.error("Error creating announcement:", error);
      res.status(500).json({ error: "Failed to create announcement" });
    }
  });

  app.patch("/api/admin/:siteId/announcements/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      const announcement = await storage.updateAnnouncement(id, req.body);
      res.json(announcement);
    } catch (error) {
      console.error("Error updating announcement:", error);
      res.status(500).json({ error: "Failed to update announcement" });
    }
  });

  app.delete("/api/admin/:siteId/announcements/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteAnnouncement(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting announcement:", error);
      res.status(500).json({ error: "Failed to delete announcement" });
    }
  });

  // Content Sections Management
  app.get("/api/admin/:siteId/content-sections", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const sections = await storage.getContentSections(siteId);
      res.json(sections);
    } catch (error) {
      console.error("Error fetching content sections:", error);
      res.status(500).json({ error: "Failed to fetch content sections" });
    }
  });

  app.post("/api/admin/:siteId/content-sections", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const validatedData = insertContentSectionSchema.parse({ ...req.body, siteId });
      const section = await storage.createContentSection(validatedData);
      res.json(section);
    } catch (error) {
      console.error("Error creating content section:", error);
      res.status(500).json({ error: "Failed to create content section" });
    }
  });

  app.patch("/api/admin/:siteId/content-sections/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      const section = await storage.updateContentSection(id, req.body);
      res.json(section);
    } catch (error) {
      console.error("Error updating content section:", error);
      res.status(500).json({ error: "Failed to update content section" });
    }
  });

  app.delete("/api/admin/:siteId/content-sections/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteContentSection(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting content section:", error);
      res.status(500).json({ error: "Failed to delete content section" });
    }
  });

  // Events Management
  app.get("/api/admin/:siteId/events", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const siteEvents = await storage.getEvents(siteId);
      res.json(siteEvents);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  app.post("/api/admin/:siteId/events", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const validatedData = insertEventSchema.parse({ ...req.body, siteId });
      const event = await storage.createEvent(validatedData);
      res.json(event);
    } catch (error) {
      console.error("Error creating event:", error);
      res.status(500).json({ error: "Failed to create event" });
    }
  });

  app.patch("/api/admin/:siteId/events/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      const event = await storage.updateEvent(id, req.body);
      res.json(event);
    } catch (error) {
      console.error("Error updating event:", error);
      res.status(500).json({ error: "Failed to update event" });
    }
  });

  app.delete("/api/admin/:siteId/events/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteEvent(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting event:", error);
      res.status(500).json({ error: "Failed to delete event" });
    }
  });

  // Success Stories Management
  app.get("/api/admin/:siteId/success-stories", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const stories = await storage.getSuccessStories(siteId);
      res.json(stories);
    } catch (error) {
      console.error("Error fetching success stories:", error);
      res.status(500).json({ error: "Failed to fetch success stories" });
    }
  });

  app.post("/api/admin/:siteId/success-stories", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const validatedData = insertSuccessStorySchema.parse({ ...req.body, siteId });
      const story = await storage.createSuccessStory(validatedData);
      res.json(story);
    } catch (error) {
      console.error("Error creating success story:", error);
      res.status(500).json({ error: "Failed to create success story" });
    }
  });

  app.patch("/api/admin/:siteId/success-stories/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      const story = await storage.updateSuccessStory(id, req.body);
      res.json(story);
    } catch (error) {
      console.error("Error updating success story:", error);
      res.status(500).json({ error: "Failed to update success story" });
    }
  });

  app.delete("/api/admin/:siteId/success-stories/:id", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteSuccessStory(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting success story:", error);
      res.status(500).json({ error: "Failed to delete success story" });
    }
  });

  // Site Settings Management
  app.patch("/api/admin/:siteId/mission", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const { headline, statement } = req.body;
      const site = await storage.updateSiteMission(siteId, headline, statement);
      res.json(site);
    } catch (error) {
      console.error("Error updating mission:", error);
      res.status(500).json({ error: "Failed to update mission" });
    }
  });

  app.patch("/api/admin/:siteId/navigation", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const { navigation } = req.body;
      const site = await storage.updateSiteNavigation(siteId, navigation);
      res.json(site);
    } catch (error) {
      console.error("Error updating navigation:", error);
      res.status(500).json({ error: "Failed to update navigation" });
    }
  });

  app.patch("/api/admin/:siteId/footer-menu", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const { footerMenu } = req.body;
      const site = await storage.updateSiteFooterMenu(siteId, footerMenu);
      res.json(site);
    } catch (error) {
      console.error("Error updating footer menu:", error);
      res.status(500).json({ error: "Failed to update footer menu" });
    }
  });

  app.patch("/api/admin/:siteId/footer-settings", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const { email, phone, address, footerLegalText } = req.body;
      const site = await storage.updateFooterSettings(siteId, email, phone, address, footerLegalText);
      res.json(site);
    } catch (error) {
      console.error("Error updating footer settings:", error);
      res.status(500).json({ error: "Failed to update footer settings" });
    }
  });

  app.patch("/api/admin/:siteId/success-stories-background", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const { imageUrl } = req.body;
      const site = await storage.updateSuccessStoriesBackground(siteId, imageUrl);
      res.json(site);
    } catch (error) {
      console.error("Error updating success stories background:", error);
      res.status(500).json({ error: "Failed to update success stories background" });
    }
  });

  app.patch("/api/admin/:siteId/hero-image", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const { imageUrl } = req.body;
      const site = await storage.updateHeroImage(siteId, imageUrl);
      res.json(site);
    } catch (error) {
      console.error("Error updating hero image:", error);
      res.status(500).json({ error: "Failed to update hero image" });
    }
  });

  app.patch("/api/admin/:siteId/enrollment-url", isAuthenticated, hasSiteAccess, async (req, res) => {
    try {
      const { siteId } = req.params;
      const { enrollmentUrl } = req.body;
      
      // Validate enrollment URL (allow empty string or valid URL)
      if (enrollmentUrl && typeof enrollmentUrl === 'string' && enrollmentUrl.trim() !== '') {
        try {
          new URL(enrollmentUrl);
        } catch {
          return res.status(400).json({ error: "Invalid URL format" });
        }
      }
      
      const site = await storage.updateEnrollmentUrl(siteId, enrollmentUrl);
      res.json(site);
    } catch (error) {
      console.error("Error updating enrollment URL:", error);
      res.status(500).json({ error: "Failed to update enrollment URL" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
