import { db } from "./db";
import { sites, events, successStories, featuredPrograms, announcements, contentSections, quickLinks, resources, deiInitiatives } from "@shared/schema";

async function seedClients() {
  console.log("Seeding client sites...");

  // Create or update Santa Clara Adult Education
  const [santaClaraSite] = await db.insert(sites).values({
    name: "Santa Clara Adult Education",
    domain: "santaclaraadulted.org",
    subdomain: "santaclara",
    logo: "/assets/scae logo for email_1760974587478.jpg",
    primaryColor: "#ff6600",
    secondaryColor: "#0066cc",
    tagline: "Where learning and community meet",
    description: "Santa Clara Adult Education offers diverse programs to help adults achieve their educational and career goals.",
    missionHeadline: "Santa Clara Adult Education - Empowering Our Community",
    missionStatement: "We provide quality adult education programs that empower students to achieve their personal, educational, and career goals. Through our diverse course offerings and supportive learning environment, we help students build the skills they need to succeed in today's world.",
    phone: "(408) 423-3500",
    email: "scae@scusd.net",
    address: "1840 Benton Street, Santa Clara, CA 95050",
    facebookUrl: "https://facebook.com/santaclaraadulted",
    twitterUrl: "https://twitter.com/scae_edu",
    instagramUrl: "https://instagram.com/santaclaraadulted",
    navigation: JSON.stringify([
      { label: "Home", path: "/" },
      { label: "Programs", path: "/programs" },
      { label: "ESL", path: "/esl" },
      { label: "High School Diploma", path: "/diploma" },
      { label: "Career Training", path: "/career" },
    ]),
    active: true,
  }).returning();

  // Create San Mateo Adult & Career Education
  const [sanMateoSite] = await db.insert(sites).values({
    name: "San Mateo Adult & Career Education",
    domain: "smace.org",
    subdomain: "sanmateo",
    logo: "/assets/smace-red-768x105_1760977640108.png",
    primaryColor: "#cc0000",
    secondaryColor: "#003366",
    tagline: "Building futures through education",
    description: "San Mateo Adult & Career Education provides quality adult education programs in a supportive environment.",
    missionHeadline: "San Mateo Adult & Career Education - Your Path to Success",
    missionStatement: "Whether you're looking to advance your career, earn your high school diploma, learn English, or pursue personal enrichment, SMACE offers programs designed to help you succeed. Our experienced instructors and supportive staff are committed to helping you achieve your goals.",
    phone: "(650) 558-2100",
    email: "SMACE_info@smuhsd.org",
    address: "789 East Poplar Avenue, San Mateo, CA 94401",
    facebookUrl: "https://facebook.com/smace",
    twitterUrl: "https://twitter.com/smace_edu",
    instagramUrl: "https://instagram.com/smaceedu",
    linkedinUrl: "https://linkedin.com/company/smace",
    navigation: JSON.stringify([
      { label: "Home", path: "/" },
      { label: "About Us", path: "/about" },
      { label: "Catalog", path: "/catalog" },
      { label: "Programs", path: "/programs" },
      { label: "Student Life", path: "/student-life" },
    ]),
    active: true,
  }).returning();

  // Create Berkeley Adult School
  const [berkeleySite] = await db.insert(sites).values({
    name: "Berkeley Adult School",
    domain: "berkeleyad​ultschool.org",
    subdomain: "berkeley",
    logo: "/assets/berkeley_adult-school-250x209-1-e1760897117395-150x54_1760974659535.jpg",
    primaryColor: "#114E90",
    secondaryColor: "#2384CC",
    tagline: "Empowering adults through lifelong learning",
    description: "Berkeley Adult School offers comprehensive educational programs for adult learners in the Berkeley community.",
    missionHeadline: "Berkeley Adult School - We are here to serve you!",
    missionStatement: "Want to pursue a hobby with support of an expert teacher and new friends? Want to build your resume and increase your earning power? Want to improve your English for living and working in the US? BAS helps you achieve your goals.",
    phone: "(510) 644-6130",
    email: "BASinfo@berkeley.net",
    address: "1939 Ward St. (on Milvia St.), Berkeley, CA 94702",
    facebookUrl: "https://facebook.com/berkeleyAdultSchool",
    instagramUrl: "https://instagram.com/berkeleyadultschool",
    navigation: JSON.stringify([
      { label: "Home", path: "/" },
      { label: "Learn English", path: "/english" },
      { label: "Finish Your Diploma", path: "/diploma" },
      { label: "Gain Work Skills", path: "/work-skills" },
      { label: "Enrich Your Life", path: "/enrichment" },
    ]),
    active: true,
  }).returning();

  console.log("✓ Client sites created");

  // Add featured programs for San Mateo
  await db.insert(featuredPrograms).values([
    {
      siteId: sanMateoSite.id,
      title: "Get Career Ready",
      description: "Build job skills and prepare for career success with our career training programs.",
      icon: "Briefcase",
      link: "/career-ready",
      displayOrder: 1,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Earn Your GED",
      description: "Prepare for and pass the GED exam to earn your high school equivalency.",
      icon: "Award",
      link: "/ged",
      displayOrder: 2,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Get Your High School Diploma",
      description: "Complete your high school education and earn your diploma.",
      icon: "GraduationCap",
      link: "/diploma",
      displayOrder: 3,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Be an Active Adult",
      description: "Stay engaged with enrichment classes and community activities.",
      icon: "Heart",
      link: "/active-adult",
      displayOrder: 4,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Learn English",
      description: "Improve your English language skills for work and daily life.",
      icon: "Globe",
      link: "/english",
      displayOrder: 5,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Grow Your Skills",
      description: "Expand your knowledge and abilities with our diverse course offerings.",
      icon: "TrendingUp",
      link: "/programs",
      displayOrder: 6,
      published: true,
    },
  ]);

  // Add featured programs for Berkeley
  await db.insert(featuredPrograms).values([
    {
      siteId: berkeleySite.id,
      title: "Learn English",
      description: "Improve your English skills for work, school, and everyday life.",
      icon: "Globe",
      link: "/english",
      displayOrder: 1,
      published: true,
    },
    {
      siteId: berkeleySite.id,
      title: "Finish Your Diploma",
      description: "Complete your high school education and earn your diploma.",
      icon: "GraduationCap",
      link: "/diploma",
      displayOrder: 2,
      published: true,
    },
    {
      siteId: berkeleySite.id,
      title: "Gain Work Skills",
      description: "Build career skills and prepare for success in the workplace.",
      icon: "Briefcase",
      link: "/work-skills",
      displayOrder: 3,
      published: true,
    },
    {
      siteId: berkeleySite.id,
      title: "Enrich Your Life",
      description: "Explore new interests and hobbies with our enrichment classes.",
      icon: "Heart",
      link: "/enrichment",
      displayOrder: 4,
      published: true,
    },
  ]);

  // Add featured programs for Santa Clara
  await db.insert(featuredPrograms).values([
    {
      siteId: santaClaraSite.id,
      title: "ESL Programs",
      description: "English as a Second Language classes for all levels.",
      icon: "Globe",
      link: "/esl",
      displayOrder: 1,
      published: true,
    },
    {
      siteId: santaClaraSite.id,
      title: "High School Diploma",
      description: "Earn your high school diploma through our flexible programs.",
      icon: "GraduationCap",
      link: "/diploma",
      displayOrder: 2,
      published: true,
    },
    {
      siteId: santaClaraSite.id,
      title: "Career Training",
      description: "Develop job skills and advance your career.",
      icon: "Briefcase",
      link: "/career",
      displayOrder: 3,
      published: true,
    },
    {
      siteId: santaClaraSite.id,
      title: "Community Programs",
      description: "Connect with your community through our enrichment classes.",
      icon: "Users",
      link: "/programs",
      displayOrder: 4,
      published: true,
    },
  ]);

  console.log("✓ Featured programs created");

  // Add announcements
  await db.insert(announcements).values([
    {
      siteId: santaClaraSite.id,
      title: "Fall 2025 Enrollment Now Open",
      content: "Registration for Fall 2025 classes is now open! Don't miss out on our expanded course offerings including new career training programs.",
      link: "/enroll",
      linkText: "Enroll Now",
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "New Career Training Programs Available",
      content: "We're excited to announce new career training programs in healthcare, technology, and skilled trades. Classes start next month!",
      link: "/programs",
      linkText: "View Programs",
      published: true,
    },
    {
      siteId: berkeleySite.id,
      title: "Extended Office Hours for Registration",
      content: "We're offering extended office hours Monday-Thursday 8am-7pm to help with registration and enrollment questions.",
      link: "/contact",
      linkText: "Contact Us",
      published: true,
    },
  ]);

  console.log("✓ Announcements created");

  // Add content section for Santa Clara
  await db.insert(contentSections).values({
    siteId: santaClaraSite.id,
    title: "Schoolwide Learner Outcomes",
    content: JSON.stringify([
      "Students will achieve measurable growth in knowledge and skills in their area of study.",
      "Students will be able to identify and access diverse resources, information and technology related to their area of study.",
      "Students will apply knowledge and skills from their area of study to their professional and/or personal lives.",
    ]),
    image: "/assets/generated_images/Adult_education_classroom_scene_d15712e7.png",
    imagePosition: "left",
    displayOrder: 1,
    published: true,
  });

  console.log("✓ Content sections created");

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

  // Add Quick Links for San Mateo (Modern Educational Best Practices)
  await db.insert(quickLinks).values([
    {
      siteId: sanMateoSite.id,
      title: "Apply Now",
      description: "Start your enrollment process and join our community",
      link: "/apply",
      icon: "FileText",
      displayOrder: 1,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Class Schedule",
      description: "Browse our current and upcoming class offerings",
      link: "/schedule",
      icon: "Calendar",
      displayOrder: 2,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Financial Aid",
      description: "Learn about scholarships and financial assistance",
      link: "/financial-aid",
      icon: "DollarSign",
      displayOrder: 3,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Contact Us",
      description: "Get in touch with our staff and advisors",
      link: "/contact",
      icon: "MessageCircle",
      displayOrder: 4,
      published: true,
    },
  ]);

  console.log("✓ Quick links created");

  // Add Resources for San Mateo (Mental Health, Support, Academic, Career)
  await db.insert(resources).values([
    {
      siteId: sanMateoSite.id,
      title: "Mental Health Counseling",
      description: "Free, confidential counseling services for all students. Our licensed counselors are here to support your mental health and wellbeing.",
      category: "mental-health",
      phone: "(650) 558-2150",
      email: "counseling@smuhsd.org",
      icon: "Heart",
      displayOrder: 1,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Crisis Support",
      description: "24/7 crisis support hotline for students in need of immediate assistance.",
      category: "mental-health",
      phone: "988",
      link: "https://988lifeline.org",
      icon: "Phone",
      displayOrder: 2,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Academic Advising",
      description: "Get guidance on course selection, academic planning, and transfer pathways to help you reach your educational goals.",
      category: "academic",
      email: "advising@smuhsd.org",
      link: "/advising",
      icon: "BookOpen",
      displayOrder: 1,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Tutoring Center",
      description: "Free tutoring services in math, English, and other subjects. Drop-in and appointment-based sessions available.",
      category: "academic",
      link: "/tutoring",
      icon: "Users",
      displayOrder: 2,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Library & Learning Commons",
      description: "Access computers, study spaces, books, and online resources to support your learning.",
      category: "academic",
      link: "/library",
      icon: "Library",
      displayOrder: 3,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Career Counseling",
      description: "Explore career options, build your resume, and prepare for job interviews with our career counselors.",
      category: "career",
      phone: "(650) 558-2170",
      email: "career@smuhsd.org",
      icon: "Briefcase",
      displayOrder: 1,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Job Placement Services",
      description: "Connect with local employers and access job listings tailored to adult education graduates.",
      category: "career",
      link: "/job-placement",
      icon: "Building",
      displayOrder: 2,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Student Support Services",
      description: "Get help with registration, financial aid, disability services, and other student needs.",
      category: "student-support",
      phone: "(650) 558-2100",
      email: "SMACE_info@smuhsd.org",
      icon: "HelpCircle",
      displayOrder: 1,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Food & Housing Assistance",
      description: "Access to food pantry, housing resources, and emergency assistance for students in need.",
      category: "student-support",
      link: "/student-assistance",
      icon: "Home",
      displayOrder: 2,
      published: true,
    },
  ]);

  console.log("✓ Resources created");

  // Add DEI Initiatives for San Mateo
  await db.insert(deiInitiatives).values([
    {
      siteId: sanMateoSite.id,
      title: "Multilingual Support Services",
      description: "We provide support in Spanish, Mandarin, Tagalog, and other languages to ensure all students can access our programs and services. Our multilingual staff and interpreters are available to assist with enrollment, advising, and classroom support.",
      link: "/multilingual-services",
      displayOrder: 1,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Inclusive Learning Environments",
      description: "We are committed to creating classrooms and programs that celebrate diversity and foster belonging. Our faculty receive ongoing training in culturally responsive teaching and inclusive pedagogy to support all learners.",
      link: "/inclusive-learning",
      displayOrder: 2,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Accessibility Services",
      description: "We provide accommodations and support for students with disabilities, ensuring equal access to all programs and facilities. This includes assistive technology, alternative format materials, and classroom accommodations.",
      link: "/accessibility",
      displayOrder: 3,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Community Partnerships",
      description: "We partner with local organizations serving diverse communities to ensure our programs meet the needs of all San Mateo County residents. These partnerships help us reach underserved populations and provide culturally relevant programming.",
      link: "/partnerships",
      displayOrder: 4,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Cultural Celebrations",
      description: "Throughout the year, we host events celebrating the diverse cultures represented in our student body, including heritage months, cultural festivals, and student showcase events that honor different traditions and backgrounds.",
      link: "/events",
      displayOrder: 5,
      published: true,
    },
    {
      siteId: sanMateoSite.id,
      title: "Equity in Enrollment",
      description: "We actively work to eliminate barriers to enrollment and success, offering flexible scheduling, online options, and support services that accommodate diverse needs including working adults, parents, and students with transportation challenges.",
      link: "/enrollment",
      displayOrder: 6,
      published: true,
    },
  ]);

  console.log("✓ DEI initiatives created");
  console.log("Seeding complete!");
}

seedClients()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Error seeding clients:", error);
    process.exit(1);
  });
