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
- **Authentication**: Replit Auth integration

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

### Generated Assets
Educational-themed images for prototyping:
- Hero images
- Service cards (web dev, calendar, DAM, marketing, branding, promotional)
- Campus scenes
- Student portraits
- Classroom photos

### Key Components
- `SiteHeader` - Main navigation header
- `HeroSection` - Landing page hero with CTA
- `ServiceCard` - Reusable service display card
- `TestimonialCard` - Client testimonial display
- `MissionValues` - Mission and values section
- `TemplateSelector` - Template selection interface
- `ClientSiteCard` - Dashboard site card
- `SiteFooter` - Footer with newsletter signup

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

## Database Schema (To Be Designed)
Future tables will need to support:
- Sites (client institutions)
- Site configurations
- Users (Akkedis staff + client users)
- Templates
- Pages/Content
- Events (for calendar)
- Digital assets (for DAM)
- Forms/Submissions

## Important Files
- `client/src/pages/LandingPage.tsx` - Main Akkedis Digital landing page
- `client/src/pages/PricingPage.tsx` - Package pricing page
- `client/src/pages/DashboardPage.tsx` - Admin dashboard (prototype)
- `client/src/pages/TemplateSelectionPage.tsx` - Template picker (prototype)
- `client/src/components/SiteHeader.tsx` - Navigation header
- `client/src/index.css` - Global styles and brand colors
- `server/db.ts` - Database configuration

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
