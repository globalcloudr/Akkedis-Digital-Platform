# Client Portal Requirements

## Overview
A self-service client portal where California Adult Education institutions can log in to manage their website content, communicate with Akkedis Digital, and request services.

## Authentication
- **Client Login Button**: Prominently displayed on client websites (not on main Akkedis Digital site)
- **Technology**: Replit Auth (already installed)
- **User Roles**: 
  - Akkedis Admin (full access)
  - Client Admin (access to their own institution's data)
  - Client Staff (limited access per client's needs)

## Client Dashboard Features

### 1. Content Management
- **Update Website Content**: Edit pages, update text, add images
- **Manage Success Stories**: Add/edit/remove student success stories
- **Event Calendar**: Add, edit, delete events for their institution
- **Digital Asset Management**: Upload and organize photos, videos, documents

### 2. Communication Center
- **Message Akkedis Digital**: Direct messaging system to communicate with your team
- **Service History**: View past communications and requests
- **Notifications**: Get updates when Akkedis responds or completes tasks

### 3. Newsletter Management
- **Submit Newsletter Content**: Send monthly newsletter information/content to Akkedis
- **Newsletter Archive**: View past newsletters
- **Newsletter Schedule**: See upcoming newsletter deadlines

### 4. Service Management
- **View Active Services**: See which package/services they're subscribed to
  - Website Development & Digital Tools
  - Digital Marketing Solutions
  - Social Media Management
  - Content Marketing Materials
  - Branding & Graphic Design
  - Promotional Products
- **Service Usage**: Track what's been delivered (e.g., "3 social media posts this month")
- **Service Requests**: See status of ongoing projects

### 5. Design & Marketing Requests
- **Submit Design Requests**: Request flyers, brochures, posters
  - Upload content/text
  - Attach reference images
  - Specify deadline
  - Add notes/requirements
- **Track Request Status**: See progress (Submitted → In Progress → Review → Complete)
- **Download Completed Work**: Access finished designs
- **Request Revisions**: Provide feedback on completed work

### 6. Social Media Management
- **Submit Post Ideas**: Send content for social media posts
- **Review Drafts**: Approve social media posts before they go live
- **Social Media Calendar**: See scheduled posts
- **Performance Reports**: View engagement metrics (if applicable)

## Implementation Priority

### Phase 1: Authentication & Basic Dashboard
- Replit Auth integration
- Client login/logout
- Basic dashboard shell
- View active services

### Phase 2: Communication & Requests
- Messaging system
- Design request submission
- Newsletter content submission
- Email notifications

### Phase 3: Content Management
- Website content editing
- Event calendar management
- Success story management
- Digital asset uploads

### Phase 4: Advanced Features
- Social media management interface
- Analytics and reporting
- Advanced permissions per user role

## Technical Considerations

### Security
- Each client can only access their own data
- Role-based permissions
- Secure file uploads
- Data validation

### User Experience
- Mobile-responsive dashboard
- Intuitive interface for non-technical users
- Clear status indicators
- Help/documentation section

### Integration with Existing Systems
- Vanco ASAP course data (read-only from client side)
- Email notifications via service like SendGrid/Mailgun
- File storage for uploaded assets

## Design Decisions

### ✅ Content Publishing Workflow
**Decision**: Clients submit changes for approval - NOT published directly to live site
- **Reasoning**: Prevents formatting issues and content overload
- **Implementation**: Changes go to "Pending Approval" queue that Akkedis reviews before publishing

### ✅ Content Editing Scope
**Decision**: Clients can only update specific sections
- **Allowed**: 
  - Pages (predefined content areas)
  - Calendar of Events (add/edit events)
  - Blog Posts / Success Stories
- **Not Allowed**: 
  - Site-wide design changes
  - Navigation structure
  - Template modifications
  - Advanced HTML/CSS editing

### ✅ Request Tracking
**Decision**: Messaging interface (not formal ticket system)
- Simple, conversational communication
- Request history visible in message thread
- Status updates via messages

### ✅ Notifications
**Decision**: Email notifications enabled
- Akkedis gets email when clients submit:
  - Content change requests
  - Messages
  - Design requests
  - Newsletter submissions
- Clients get email when:
  - Akkedis responds to messages
  - Content is approved/published
  - Design work is complete

### 🔲 Pricing/Billing Display
**Status**: To be determined
- Should clients see their current package details?
- Should they see billing history?
- Should they be able to upgrade packages through the portal?
