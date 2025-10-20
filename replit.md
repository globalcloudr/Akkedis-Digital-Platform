# Akkedis Digital - Multi-Tenant Website Platform

## Project Overview
A custom multi-tenant website platform for Akkedis Digital, a marketing agency serving California Adult Education institutions. The platform features a main agency site and template-based client sites with self-service content management.

## Business Context
- **Company**: Akkedis Digital
- **Target Market**: California Adult Education institutions
- **Services**: Digital marketing, web design, branding, graphic design, promotional products, and custom web applications
- **Pricing Model**: Package-based (Starter, Professional, Enterprise)

## Brand Identity
- **Primary Color**: Orange (HSL: 28 100% 50%) - from Akkedis Digital logo
- **Logo**: `attached_assets/akkedis 2_1760969721099.png`
- **Design Approach**: Modern, professional, education-focused

## Architecture & Technical Stack
- **Frontend**: React + TypeScript + Vite
- **Backend**: Express.js + Node.js
- **Database**: PostgreSQL (Neon-backed via Replit)
- **Routing**: Wouter
- **UI Components**: Shadcn UI + Radix UI
- **Styling**: Tailwind CSS
- **Authentication**: Replit Auth (OpenID Connect) - supports Google, GitHub, X, Apple, and email/password login
- **Session Management**: Express-session with PostgreSQL store (connect-pg-simple)

## Multi-Tenant Architecture

### Domain Strategy
**CRITICAL REQUIREMENT**: Each client institution must have their own custom domain.

- **Agency Site**: akkedisdigital.com (or similar) - showcases Akkedis Digital's services and portfolio
- **Client Sites**: Each client gets their own domain
  - Example: `santaclaraadulted.org` for Santa Clara Adult Education
  - Example: `berkeleyadultschool.edu` for Berkeley Adult School
  - The client's domain name must be displayed in the browser, NOT Akkedis Digital's domain
  - Each site is branded for the specific institution, not for Akkedis Digital

### Implementation Considerations (To Be Implemented)
1. **Domain Routing**: System needs to identify which client site to serve based on the incoming domain
2. **Site Configuration**: Each client site needs its own:
   - Branding (logo, colors, name)
   - Content (pages, events, assets)
   - Configuration (features enabled/disabled)
3. **Template System**: Pre-built templates that can be customized per client
4. **Content Management**: Self-service system for clients to manage their own content

## Current Implementation Status

### Authentication & Authorization
- **Provider**: Replit Auth (OpenID Connect)
- **Login Methods**: Google, GitHub, X (Twitter), Apple, Email/Password
- **Session Storage**: PostgreSQL-backed sessions for security and scalability
- **User Roles**:
  - `admin`: Akkedis Digital staff - can manage all client sites
  - `client`: School staff - can only manage their assigned site
- **Permission Model**:
  - All admin routes protected by `isAuthenticated` middleware
  - Site-specific routes protected by `hasSiteAccess` middleware
  - Only admins can assign users to sites (prevents privilege escalation)

### Self-Service Admin Dashboard (`/admin`)
- **Secure Login**: Users authenticate via Replit Auth before accessing dashboard
- **Site Selector**: Admin users can select which client site to manage; client users automatically see their assigned site
- **Content Management**:
  - **Featured Programs**: Add, edit, delete featured programs with title, description, icon, link
  - **Announcements**: Create and manage important site announcements
  - **Mission Statement**: Update institution mission headline and statement
  - **Navigation Menu**: Customize site navigation menu items
- **Tenant Isolation**: Users can only manage content for their assigned site(s)
- **Real-time Updates**: Changes immediately reflect on client sites

### Completed Features
- ✅ Main Akkedis Digital landing page with hero section
- ✅ Services section showcasing all 6 service categories:
  - **Website Development & Digital Tools**: Custom websites + integrated event calendars + digital asset management + Vanco ASAP course display integration
  - **Digital Marketing Solutions**: SEO, online advertising, analytics, enrollment strategies
  - **Social Media Management**: Content creation, post design, scheduling, community engagement
  - **Content Marketing Materials**: Class catalogs, brochures, flyers, course schedules
  - **Branding & Graphic Design**: Visual identity, logo design, brand guidelines
  - **Promotional Products**: Branded merchandise and materials
- ✅ Pricing page with package-based tiers (Starter, Professional, Enterprise)
- ✅ Template selection interface (prototype)
- ✅ Dashboard interface (prototype)
- ✅ Navigation system with anchor links
- ✅ Brand color integration throughout
- ✅ Reusable component library
- ✅ Mission & Values section
- ✅ Success stories/testimonials section
- ✅ Multi-tenant database schema with support for:
  - Client sites with custom branding (logos, colors, taglines)
  - Custom navigation menus per client
  - Calendar events management
  - Student success stories
  - Custom pages
  - User authentication with role-based permissions
  - Featured programs per site
  - Announcements per site
  - Content sections per site
  - Sessions table for secure authentication
- ✅ Self-service admin dashboard with authentication
  - Secure Replit Auth integration (OpenID Connect)
  - Role-based access control (admin vs client)
  - Site-specific permissions and tenant isolation
  - CRUD interfaces for featured programs, announcements, mission statement, navigation menu
  - Protected API endpoints with authentication and authorization middleware
- ✅ Three live client site prototypes:
  - **Santa Clara Adult Education** (`/client/santaclara`)
    - Official branding: Orange #ff6600 (primary), Blue #0066cc (secondary)
    - Tagline: "Where learning and community meet"
    - Custom navigation: Home, Programs, ESL, High School Diploma, Career Training, Events, Contact
    - Logo displayed in header
    - Sample events and success stories
  - **San Mateo Adult & Career Education** (`/client/sanmateo`)
    - Official branding: Red #cc0000 (primary), Blue #003366 (secondary)
    - Tagline: "Building futures through education"
    - Custom navigation: Home, About Us, Catalog, Programs, Student Life
    - High-quality logo (768x105px) displayed in header
    - Sample events and success stories
  - **Berkeley Adult School** (`/client/berkeley`)
    - Official branding per BAS Brand Guidelines:
      - Primary: Dark Blue #114E90 (Pantone 2945U)
      - Secondary: Light Blue #2384CC (Pantone 2995U)
      - Accent: Green #8DB46A (Pantone 358U)
    - Tagline: "Empowering adults through lifelong learning"
    - Typography: Montserrat Bold (BAS), Avenir Black/Medium
    - Custom navigation: Home, Learn English, Finish Your Diploma, Gain Work Skills, Enrich Your Life, Events, Class Catalog, Register
    - Logo displayed in header
    - Sample events and success stories
- ✅ Calendar of Events component with filtering and display
- ✅ Student Success Stories showcase component

### Generated Assets
Educational-themed images for prototyping:
- Hero images
- Service cards (web dev, calendar, DAM, marketing, branding, promotional)
- Campus scenes
- Student portraits
- Classroom photos

### Key Components
- `SiteHeader` - Main navigation header (supports custom logos and navigation menus)
- `HeroSection` - Landing page hero with CTA (supports custom primary colors)
- `ServiceCard` - Reusable service display card
- `TestimonialCard` - Client testimonial display
- `MissionValues` - Mission and values section
- `TemplateSelector` - Template selection interface
- `ClientSiteCard` - Dashboard site card
- `SiteFooter` - Footer with newsletter signup
- `CalendarSection` - Event calendar display with date formatting and categories
- `SuccessStoriesSection` - Student success story showcase with quotes and programs

## Planned Features (Phased Development)

### Phase 1: MVP Template System (Current Phase)
- Basic website templates
- Simple content editing
- Static pages
- Basic branding customization

### Phase 2: Advanced Features
- Calendar of Events system with event management
- Digital Asset Management (DAM) system
- Vanco ASAP integration (embed course/class components into client websites)
  - Note: Clients use Vanco's ASAP software for student registration
  - Akkedis integrates Vanco's GO Library components to display courses on client websites
  - Documentation: https://developer.asapconnected.com/golibrary.html
- Student success story showcase (variable quantity per client - some have a few, some have many)
- Newsletter signup forms
- Advanced content management

### Content Terminology
**Important Distinction**:
- **Akkedis Digital Site**: "Testimonials" - feedback from client institutions about Akkedis services
- **Client Institution Sites**: "Success Stories" - showcase of past student achievements and transformations
  - Each client has varying numbers of success stories (some have a few, others have many)
  - Need flexible display system to accommodate different quantities

### Phase 3: Self-Service Client Portal
See detailed requirements in `client-portal-requirements.md`

**Core Features**:
- **Client Login**: Replit Auth-based authentication system
- **Dashboard**: Central hub for clients to manage their institution's website and services
- **Content Management**: Update website content, manage success stories, add events
- **Communication Center**: Message Akkedis Digital, submit newsletter content
- **Service Management**: View subscribed services and usage
- **Design Requests**: Submit and track flyer/brochure/design requests
- **Social Media Collaboration**: Submit post ideas, review drafts

**User Experience Goals**:
- Self-service reduces workload on Akkedis team
- Clients have 24/7 access to submit requests and view status
- Transparent communication and project tracking
- Mobile-friendly for busy administrators

## Database Schema

### Implemented Tables
- **sites** - Client institution sites with:
  - id, name, domain, subdomain
  - logo path
  - primaryColor, secondaryColor
  - tagline, description
  - navigation (JSON string of menu items)
  - active status, timestamps
- **events** - Calendar events with:
  - id, siteId (foreign key to sites)
  - title, description
  - startDate, endDate
  - location, category
  - published status, timestamps
- **successStories** - Student success stories with:
  - id, siteId (foreign key to sites)
  - studentName, story, quote
  - image path, program, year
  - published status, timestamps
- **pages** - Custom pages for client sites with:
  - id, siteId (foreign key to sites)
  - title, slug, content
  - published status, timestamps
- **users** - User accounts with:
  - id, username, password
  - siteId (foreign key to sites, nullable)
  - role (akkedis_admin or client)

### Future Tables
- Templates
- Digital assets (for DAM)
- Forms/Submissions
- Messages/Communications

## Important Files
- `client/src/pages/LandingPage.tsx` - Main Akkedis Digital landing page
- `client/src/pages/PricingPage.tsx` - Package pricing page
- `client/src/pages/DashboardPage.tsx` - Admin dashboard (prototype)
- `client/src/pages/TemplateSelectionPage.tsx` - Template picker (prototype)
- `client/src/pages/ClientShowcasePage.tsx` - Client showcase page displaying all client sites
- `client/src/pages/ClientSitePage.tsx` - Dynamic client site template page
- `client/src/components/SiteHeader.tsx` - Navigation header with custom logo/menu support
- `client/src/components/CalendarSection.tsx` - Event calendar component
- `client/src/components/SuccessStoriesSection.tsx` - Success stories showcase
- `client/src/index.css` - Global styles and brand colors
- `server/index.ts` - Express server setup with static asset serving
- `server/db.ts` - Database configuration
- `server/routes.ts` - API routes for site data, events, and stories
- `server/seed-clients.ts` - Database seeding for client sites
- `shared/schema.ts` - Database schema definitions

## Design Guidelines
Stored in `design_guidelines.md` - contains detailed design system specifications for:
- Color palette
- Typography
- Component styling
- Layout patterns
- Interactive states

## Notes & Decisions
- **WordPress Multi-site**: Rejected due to Replit environment limitations
- **Custom Solution**: Chosen for flexibility and control
- **In-Memory Storage**: Currently used for prototyping; will migrate to PostgreSQL for production
- **Phased Approach**: Start with basic templates, add advanced features incrementally

## User Preferences
- Package-based pricing model (not per-feature pricing)
- All services must be visible to potential clients
- Focus on California Adult Education market
- Professional, modern design aesthetic
