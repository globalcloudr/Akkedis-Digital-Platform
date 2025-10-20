import { db } from "./db";
import { sites, events, successStories } from "@shared/schema";

async function seedClients() {
  console.log("Seeding client sites...");

  // Create Santa Clara Adult Education
  const [santaClaraSite] = await db.insert(sites).values({
    name: "Santa Clara Adult Education",
    domain: "santaclaraadulted.org",
    subdomain: "santaclara",
    logo: "/assets/scae logo for email_1760974587478.jpg",
    primaryColor: "#ff6600", // Orange from logo
    secondaryColor: "#0066cc", // Blue from logo
    tagline: "Where learning and community meet",
    description: "Santa Clara Adult Education offers diverse programs to help adults achieve their educational and career goals.",
    navigation: JSON.stringify([
      { label: "Home", path: "/" },
      { label: "Programs", path: "/programs" },
      { label: "ESL", path: "/esl" },
      { label: "High School Diploma", path: "/diploma" },
      { label: "Career Training", path: "/career" },
      { label: "Events", path: "/events" },
      { label: "Contact", path: "/contact" },
    ]),
    active: true,
  }).returning();

  // Create San Mateo Adult & Career Education
  const [sanMateoSite] = await db.insert(sites).values({
    name: "San Mateo Adult & Career Education",
    domain: "smace.org",
    subdomain: "sanmateo",
    logo: "/assets/smace-red-300x41-1-150x41_1760974630912.jpg",
    primaryColor: "#cc0000", // Red from logo
    secondaryColor: "#003366", // Blue from logo
    tagline: "Building futures through education",
    description: "San Mateo Adult & Career Education provides quality adult education programs in a supportive environment.",
    navigation: JSON.stringify([
      { label: "Home", path: "/" },
      { label: "Course Catalog", path: "/catalog" },
      { label: "Get Career Ready", path: "/career-ready" },
      { label: "Earn Your GED", path: "/ged" },
      { label: "High School Diploma", path: "/diploma" },
      { label: "Be an Active Adult", path: "/active-adult" },
      { label: "Learn English", path: "/english" },
      { label: "Enroll Now", path: "/enroll" },
    ]),
    active: true,
  }).returning();

  // Create Berkeley Adult School
  const [berkeleySite] = await db.insert(sites).values({
    name: "Berkeley Adult School",
    domain: "berkeleyad​ultschool.org",
    subdomain: "berkeley",
    logo: "/assets/berkeley_adult-school-250x209-1-e1760897117395-150x54_1760974659535.jpg",
    primaryColor: "#006633", // Green from logo
    secondaryColor: "#0066cc", // Blue from logo
    tagline: "Empowering adults through lifelong learning",
    description: "Berkeley Adult School offers comprehensive educational programs for adult learners in the Berkeley community.",
    navigation: JSON.stringify([
      { label: "Home", path: "/" },
      { label: "Learn English", path: "/english" },
      { label: "Finish Your Diploma", path: "/diploma" },
      { label: "Gain Work Skills", path: "/work-skills" },
      { label: "Enrich Your Life", path: "/enrichment" },
      { label: "Events", path: "/events" },
      { label: "Class Catalog", path: "/catalog" },
      { label: "Register", path: "/register" },
    ]),
    active: true,
  }).returning();

  console.log("✓ Client sites created");

  // Add sample events for Santa Clara
  await db.insert(events).values([
    {
      siteId: santaClaraSite.id,
      title: "ESL Conversation Club",
      description: "Practice English conversation skills in a friendly, supportive environment.",
      startDate: new Date("2025-11-01T18:00:00"),
      endDate: new Date("2025-11-01T19:30:00"),
      location: "Room 101",
      category: "ESL",
      published: true,
    },
    {
      siteId: santaClaraSite.id,
      title: "High School Equivalency Orientation",
      description: "Learn about our High School Equivalency program and get started on your path to a diploma.",
      startDate: new Date("2025-11-05T17:00:00"),
      endDate: new Date("2025-11-05T18:00:00"),
      location: "Main Office",
      category: "Orientation",
      published: true,
    },
    {
      siteId: santaClaraSite.id,
      title: "Career Workshop: Resume Writing",
      description: "Improve your resume and learn tips for successful job applications.",
      startDate: new Date("2025-11-10T14:00:00"),
      endDate: new Date("2025-11-10T16:00:00"),
      location: "Computer Lab",
      category: "Career Development",
      published: true,
    },
  ]);

  console.log("✓ Sample events created");

  // Add sample success stories for Santa Clara
  await db.insert(successStories).values([
    {
      siteId: santaClaraSite.id,
      studentName: "Maria Rodriguez",
      story: "After completing the ESL program, Maria improved her English skills and secured a position as a medical assistant at a local clinic.",
      quote: "The teachers believed in me even when I didn't believe in myself. Now I have a career I love!",
      program: "ESL",
      year: 2024,
      published: true,
    },
    {
      siteId: santaClaraSite.id,
      studentName: "James Chen",
      story: "James earned his High School Equivalency certificate and went on to community college, where he's now studying computer science.",
      quote: "Getting my diploma opened so many doors. I'm grateful for the support I received at Santa Clara Adult Ed.",
      program: "High School Equivalency",
      year: 2023,
      published: true,
    },
  ]);

  console.log("✓ Sample success stories created");
  console.log("Seeding complete!");
}

seedClients()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Error seeding clients:", error);
    process.exit(1);
  });
