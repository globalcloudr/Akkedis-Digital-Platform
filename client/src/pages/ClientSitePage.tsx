import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import type { Site, Event, SuccessStory, FeaturedProgram, Announcement, ContentSection } from "@shared/schema";
import ModernLayout from "@/components/layouts/ModernLayout";
import ClassicLayout from "@/components/layouts/ClassicLayout";
import MinimalLayout from "@/components/layouts/MinimalLayout";
import BoldLayout from "@/components/layouts/BoldLayout";

export default function ClientSitePage() {
  const params = useParams<{ subdomain: string }>();
  const [location] = useLocation();
  
  // Get subdomain from params or from pathname (for direct routes like /santaclara)
  const subdomain = params.subdomain || location.replace('/', '');

  // Fetch site data
  const { data: site, isLoading: siteLoading } = useQuery<Site>({
    queryKey: [`/api/sites/${subdomain}`],
  });

  // Fetch events
  const { data: events = [], isLoading: eventsLoading } = useQuery<Event[]>({
    queryKey: [`/api/sites/${site?.id}/events`],
    enabled: !!site?.id,
  });

  // Fetch success stories
  const { data: stories = [], isLoading: storiesLoading } = useQuery<SuccessStory[]>({
    queryKey: [`/api/sites/${site?.id}/success-stories`],
    enabled: !!site?.id,
  });

  // Fetch featured programs
  const { data: programs = [] } = useQuery<FeaturedProgram[]>({
    queryKey: [`/api/sites/${site?.id}/featured-programs`],
    enabled: !!site?.id,
  });

  // Fetch announcements
  const { data: announcements = [] } = useQuery<Announcement[]>({
    queryKey: [`/api/sites/${site?.id}/announcements`],
    enabled: !!site?.id,
  });

  // Fetch content sections
  const { data: contentSections = [] } = useQuery<ContentSection[]>({
    queryKey: [`/api/sites/${site?.id}/content-sections`],
    enabled: !!site?.id,
  });

  if (siteLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!site) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Site Not Found</h1>
          <p className="text-muted-foreground">The requested site does not exist.</p>
        </div>
      </div>
    );
  }

  // Determine which layout to use based on site theme
  const theme = site.theme || "modern";
  const layoutProps = {
    site,
    subdomain,
    events,
    stories,
    programs,
    announcements,
    contentSections,
  };

  // Render the appropriate layout
  switch (theme) {
    case "classic":
      return <ClassicLayout {...layoutProps} />;
    case "minimal":
      return <MinimalLayout {...layoutProps} />;
    case "bold":
      return <BoldLayout {...layoutProps} />;
    case "modern":
    default:
      return <ModernLayout {...layoutProps} />;
  }
}
