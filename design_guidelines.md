# Design Guidelines: Akkedis Digital Multi-Tenant Platform

## Design Approach

**Hybrid Strategy:** Design system foundation for admin interfaces with education-focused creative expression for public-facing sites.

**Primary References:**
- Current Akkedis Digital aesthetic (clean, professional, trust-focused)
- Linear (admin dashboard inspiration)
- Education sector leaders (modern adult education websites)
- Notion (content management interface)

## Core Design Principles

1. **Professional Trust:** Education institutions require polished, credible design
2. **Clarity Over Complexity:** Both administrators and clients need intuitive interfaces
3. **Accessibility First:** WCAG AA compliance for education sector requirements
4. **Scalable Templates:** Designs that work for diverse school brands and sizes

## Color Palette

### Akkedis Digital Brand (Main Site & Admin)
**Light Mode:**
- Primary: 200 60% 45% (professional teal/blue)
- Secondary: 220 15% 25% (deep charcoal for text)
- Accent: 160 50% 50% (complementary teal for CTAs)
- Background: 0 0% 98% (soft white)
- Surface: 0 0% 100% (pure white cards)

**Dark Mode:**
- Primary: 200 55% 60% (lighter teal)
- Secondary: 220 15% 85% (light gray text)
- Accent: 160 45% 55% (accent teal)
- Background: 220 15% 10% (deep blue-black)
- Surface: 220 15% 15% (elevated surfaces)

### Client Site Templates
**Flexible Color System:** Each client template supports custom brand colors
- Primary: Client's main brand color (customizable)
- Secondary: Automatically generated complement
- Neutral palette: Consistent grayscale for all templates

## Typography

**Font Families:**
- Primary: Inter (clean, modern, excellent readability)
- Headings: Inter (weights: 600-700)
- Body: Inter (weights: 400-500)
- Accent: Optional Playfair Display for educational elegance (hero sections only)

**Type Scale:**
- Hero: text-5xl to text-7xl (60-72px)
- H1: text-4xl (36-48px)
- H2: text-3xl (30-36px)
- H3: text-2xl (24-30px)
- Body: text-base to text-lg (16-18px)
- Small: text-sm (14px)

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 8, 12, 16, 20, 24 (keep it consistent)

**Section Padding:**
- Desktop: py-20 to py-32
- Tablet: py-16 to py-24
- Mobile: py-12 to py-16

**Container Widths:**
- Full-width sections: w-full with max-w-7xl centered
- Content sections: max-w-6xl
- Text content: max-w-4xl
- Dashboard: max-w-screen-2xl

**Grid Systems:**
- Client sites: 12-column grid (lg:grid-cols-3 for features, lg:grid-cols-2 for services)
- Dashboard: Sidebar + main content (fixed 280px sidebar, flex-1 main area)

## Component Library

### Admin Dashboard Components

**Navigation:**
- Fixed left sidebar (280px) with collapsible sections
- Top bar with search, notifications, profile
- Breadcrumb navigation for deep pages
- Dark mode with surface elevation (bg-surface-elevated)

**Data Display:**
- Client site cards with thumbnail preview, status badge, last edited
- Table views for client list (striped rows, hover states)
- Status indicators: Success (green), Warning (amber), Info (blue)
- Metrics cards with icon, number, label, change indicator

**Forms & Inputs:**
- Consistent form styling with labels above inputs
- Color picker for brand customization
- Image upload with drag-drop and preview
- Multi-step wizard for site creation (progress indicator)

### Client Website Templates

**Hero Sections:**
- Large hero image (full-width, 80vh) with overlay gradient for text readability
- Centered headline + subheadline + CTA button
- Blur background on outline buttons over images
- Alternative: Split hero (60/40) with image on right, content on left

**Feature/Program Showcases:**
- 3-column grid on desktop (lg:grid-cols-3), stack on mobile
- Icon (top), title, description, "Learn More" link
- Hover lift effect (subtle translate-y)
- Consistent card heights with equal padding

**Success Stories/Testimonials:**
- 2-column alternating layout with student photo + quote
- Photo on left for odd items, right for even (visual rhythm)
- Large quote marks, attribution with role
- Background: subtle tinted section (bg-primary/5)

**Calendar of Events:**
- List view with date badge (left), event details (right)
- Filters: Upcoming, Past, Category
- Hover state reveals "Add to Calendar" option

**Footer:**
- 4-column layout: About, Quick Links, Programs, Contact
- Newsletter signup form (inline, email + submit)
- Social media icons (consistent sizing, hover color shift)
- Copyright + accessibility statement

### Common Patterns

**Buttons:**
- Primary: bg-primary text-white with hover darkening
- Secondary: bg-white text-primary border-primary
- Outline over images: bg-white/10 backdrop-blur border-white text-white

**Cards:**
- Subtle shadow: shadow-sm
- Hover: shadow-md + scale-[1.02]
- Rounded corners: rounded-lg (8px)
- Padding: p-6 to p-8

**Navigation:**
- Sticky header with blur backdrop
- Mobile: Hamburger menu with slide-in drawer
- Desktop: Horizontal nav with dropdown menus for services

## Images

**Required Images:**

1. **Akkedis Main Site:**
   - Hero: Modern office/team collaboration image (1920x1080)
   - Service sections: 3-4 relevant marketing/education images
   - Client logos: Actual client school logos in case studies section

2. **Client Templates:**
   - Hero: School-specific (students learning, campus, diverse classrooms)
   - Program cards: Representative images for ESL, CTE, High School Completion, etc.
   - Success stories: Student portraits (diverse representation)
   - About section: Campus/facility photos

3. **Dashboard:**
   - Empty state illustrations for new client onboarding
   - Template preview thumbnails

**Image Treatment:**
- All hero images: subtle overlay gradient for text contrast
- Aspect ratios: 16:9 for hero, 4:3 for cards, 1:1 for testimonial photos
- Lazy loading for performance
- Alt text required for accessibility

## Animations

**Minimal & Purposeful:**
- Page transitions: Fade in (300ms)
- Button hover: Scale 1.02 + color shift (200ms)
- Card hover: Lift (translate-y-1) + shadow (250ms)
- Form validation: Shake on error (400ms)
- NO: Scroll-triggered animations, parallax, complex page transitions

## Responsive Breakpoints

- Mobile: < 640px (single column, stacked navigation)
- Tablet: 640px - 1024px (2-column grids, hybrid navigation)
- Desktop: > 1024px (full multi-column layouts)
- Large: > 1280px (max-width constraints apply)

## Accessibility

- Minimum contrast ratio: 4.5:1 for text
- Focus indicators: 2px solid ring on all interactive elements
- Skip navigation links for keyboard users
- ARIA labels on icon-only buttons
- Form validation with clear error messages
- Consistent dark mode across all inputs and text fields

## Content Strategy for Client Sites

**Page Structure (Standard Template):**
1. Hero with school name + tagline
2. Welcome/About section
3. Programs offered (3-6 cards)
4. Success stories (2-3 featured)
5. Upcoming events calendar
6. Contact/Enrollment CTA
7. Footer with resources

**Multi-Column Usage:**
- Programs: 3-column desktop, 1-column mobile
- Success stories: 2-column desktop
- Events: Single column list (easier scanning)
- Contact: 2-column (form + info)

This creates a comprehensive, scalable design system that serves both Akkedis Digital's admin needs and produces professional, accessible websites for California Adult Education clients.