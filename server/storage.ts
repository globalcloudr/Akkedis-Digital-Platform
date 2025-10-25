import {
  type User,
  type UpsertUser,
  users,
  sites,
  featuredPrograms,
  announcements,
  contentSections,
  events,
  successStories,
  type Site,
  type FeaturedProgram,
  type InsertFeaturedProgram,
  type Announcement,
  type InsertAnnouncement,
  type ContentSection,
  type InsertContentSection,
  type Event,
  type InsertEvent,
  type SuccessStory,
  type InsertSuccessStory,
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserSite(userId: string, siteId: string): Promise<User | undefined>;
  
  // Site operations
  getSite(subdomain: string): Promise<Site | undefined>;
  
  // Featured Programs operations
  getFeaturedPrograms(siteId: string): Promise<FeaturedProgram[]>;
  createFeaturedProgram(program: InsertFeaturedProgram): Promise<FeaturedProgram>;
  updateFeaturedProgram(id: string, program: Partial<InsertFeaturedProgram>): Promise<FeaturedProgram | undefined>;
  deleteFeaturedProgram(id: string): Promise<void>;
  
  // Announcements operations
  getAnnouncements(siteId: string): Promise<Announcement[]>;
  createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement>;
  updateAnnouncement(id: string, announcement: Partial<InsertAnnouncement>): Promise<Announcement | undefined>;
  deleteAnnouncement(id: string): Promise<void>;
  
  // Content Sections operations
  getContentSections(siteId: string): Promise<ContentSection[]>;
  createContentSection(section: InsertContentSection): Promise<ContentSection>;
  updateContentSection(id: string, section: Partial<InsertContentSection>): Promise<ContentSection | undefined>;
  deleteContentSection(id: string): Promise<void>;
  
  // Events operations
  getEvents(siteId: string): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<void>;
  
  // Success Stories operations
  getSuccessStories(siteId: string): Promise<SuccessStory[]>;
  createSuccessStory(story: InsertSuccessStory): Promise<SuccessStory>;
  updateSuccessStory(id: string, story: Partial<InsertSuccessStory>): Promise<SuccessStory | undefined>;
  deleteSuccessStory(id: string): Promise<void>;
  
  // Site settings operations
  updateSiteMission(siteId: string, headline: string, statement: string): Promise<Site | undefined>;
  updateSiteNavigation(siteId: string, navigation: string): Promise<Site | undefined>;
  updateSiteFooterMenu(siteId: string, footerMenu: string): Promise<Site | undefined>;
  updateFooterSettings(siteId: string, email: string, phone: string, address: string, footerLegalText: string): Promise<Site | undefined>;
  updateSuccessStoriesBackground(siteId: string, imageUrl: string): Promise<Site | undefined>;
  updateHeroImage(siteId: string, imageUrl: string): Promise<Site | undefined>;
  updateEnrollmentUrl(siteId: string, enrollmentUrl: string): Promise<Site | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    let existingUser: User | undefined;
    
    // First try to find user by ID (if ID is provided)
    if (userData.id) {
      [existingUser] = await db.select().from(users).where(eq(users.id, userData.id));
    }
    
    // If not found by ID, try to find by email (if email is provided)
    if (!existingUser && userData.email) {
      [existingUser] = await db.select().from(users).where(eq(users.email, userData.email));
    }
    
    // If user exists (either by ID or email), update them
    if (existingUser) {
      const [updatedUser] = await db
        .update(users)
        .set({
          ...userData,
          id: existingUser.id, // Keep the original ID
          updatedAt: new Date(),
        })
        .where(eq(users.id, existingUser.id))
        .returning();
      return updatedUser;
    }
    
    // Otherwise, insert new user
    const [newUser] = await db
      .insert(users)
      .values(userData)
      .returning();
    return newUser;
  }

  async updateUserSite(userId: string, siteId: string): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ siteId, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }
  
  // Site operations
  async getSite(subdomain: string): Promise<Site | undefined> {
    const [site] = await db.select().from(sites).where(eq(sites.subdomain, subdomain));
    return site;
  }
  
  // Featured Programs operations
  async getFeaturedPrograms(siteId: string): Promise<FeaturedProgram[]> {
    return await db.select().from(featuredPrograms).where(eq(featuredPrograms.siteId, siteId));
  }

  async createFeaturedProgram(program: InsertFeaturedProgram): Promise<FeaturedProgram> {
    const [created] = await db.insert(featuredPrograms).values(program).returning();
    return created;
  }

  async updateFeaturedProgram(id: string, program: Partial<InsertFeaturedProgram>): Promise<FeaturedProgram | undefined> {
    const [updated] = await db
      .update(featuredPrograms)
      .set({ ...program, updatedAt: new Date() })
      .where(eq(featuredPrograms.id, id))
      .returning();
    return updated;
  }

  async deleteFeaturedProgram(id: string): Promise<void> {
    await db.delete(featuredPrograms).where(eq(featuredPrograms.id, id));
  }
  
  // Announcements operations
  async getAnnouncements(siteId: string): Promise<Announcement[]> {
    return await db.select().from(announcements).where(eq(announcements.siteId, siteId));
  }

  async createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement> {
    const [created] = await db.insert(announcements).values(announcement).returning();
    return created;
  }

  async updateAnnouncement(id: string, announcement: Partial<InsertAnnouncement>): Promise<Announcement | undefined> {
    const [updated] = await db
      .update(announcements)
      .set({ ...announcement, updatedAt: new Date() })
      .where(eq(announcements.id, id))
      .returning();
    return updated;
  }

  async deleteAnnouncement(id: string): Promise<void> {
    await db.delete(announcements).where(eq(announcements.id, id));
  }
  
  // Content Sections operations
  async getContentSections(siteId: string): Promise<ContentSection[]> {
    return await db.select().from(contentSections).where(eq(contentSections.siteId, siteId));
  }

  async createContentSection(section: InsertContentSection): Promise<ContentSection> {
    const [created] = await db.insert(contentSections).values(section).returning();
    return created;
  }

  async updateContentSection(id: string, section: Partial<InsertContentSection>): Promise<ContentSection | undefined> {
    const [updated] = await db
      .update(contentSections)
      .set({ ...section, updatedAt: new Date() })
      .where(eq(contentSections.id, id))
      .returning();
    return updated;
  }

  async deleteContentSection(id: string): Promise<void> {
    await db.delete(contentSections).where(eq(contentSections.id, id));
  }
  
  // Events operations
  async getEvents(siteId: string): Promise<Event[]> {
    return await db.select().from(events).where(eq(events.siteId, siteId));
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [created] = await db.insert(events).values(event).returning();
    return created;
  }

  async updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined> {
    const [updated] = await db
      .update(events)
      .set({ ...event, updatedAt: new Date() })
      .where(eq(events.id, id))
      .returning();
    return updated;
  }

  async deleteEvent(id: string): Promise<void> {
    await db.delete(events).where(eq(events.id, id));
  }
  
  // Success Stories operations
  async getSuccessStories(siteId: string): Promise<SuccessStory[]> {
    return await db.select().from(successStories).where(eq(successStories.siteId, siteId));
  }

  async createSuccessStory(story: InsertSuccessStory): Promise<SuccessStory> {
    const [created] = await db.insert(successStories).values(story).returning();
    return created;
  }

  async updateSuccessStory(id: string, story: Partial<InsertSuccessStory>): Promise<SuccessStory | undefined> {
    const [updated] = await db
      .update(successStories)
      .set({ ...story, updatedAt: new Date() })
      .where(eq(successStories.id, id))
      .returning();
    return updated;
  }

  async deleteSuccessStory(id: string): Promise<void> {
    await db.delete(successStories).where(eq(successStories.id, id));
  }
  
  // Site settings operations
  async updateSiteMission(siteId: string, headline: string, statement: string): Promise<Site | undefined> {
    const [updated] = await db
      .update(sites)
      .set({ missionHeadline: headline, missionStatement: statement })
      .where(eq(sites.id, siteId))
      .returning();
    return updated;
  }

  async updateSiteNavigation(siteId: string, navigation: string): Promise<Site | undefined> {
    const [updated] = await db
      .update(sites)
      .set({ navigation })
      .where(eq(sites.id, siteId))
      .returning();
    return updated;
  }

  async updateSiteFooterMenu(siteId: string, footerMenu: string): Promise<Site | undefined> {
    const [updated] = await db
      .update(sites)
      .set({ footerMenu })
      .where(eq(sites.id, siteId))
      .returning();
    return updated;
  }

  async updateFooterSettings(siteId: string, email: string, phone: string, address: string, footerLegalText: string): Promise<Site | undefined> {
    const [updated] = await db
      .update(sites)
      .set({ email, phone, address, footerLegalText })
      .where(eq(sites.id, siteId))
      .returning();
    return updated;
  }

  async updateSuccessStoriesBackground(siteId: string, imageUrl: string): Promise<Site | undefined> {
    const [updated] = await db
      .update(sites)
      .set({ successStoriesBackgroundImage: imageUrl })
      .where(eq(sites.id, siteId))
      .returning();
    return updated;
  }

  async updateHeroImage(siteId: string, imageUrl: string): Promise<Site | undefined> {
    const [updated] = await db
      .update(sites)
      .set({ heroImage: imageUrl })
      .where(eq(sites.id, siteId))
      .returning();
    return updated;
  }

  async updateEnrollmentUrl(siteId: string, enrollmentUrl: string): Promise<Site | undefined> {
    const [updated] = await db
      .update(sites)
      .set({ enrollmentUrl })
      .where(eq(sites.id, siteId))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
