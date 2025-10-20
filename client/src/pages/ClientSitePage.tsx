import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import CalendarSection from "@/components/CalendarSection";
import SuccessStoriesSection from "@/components/SuccessStoriesSection";
import SiteFooter from "@/components/SiteFooter";
import type { Site, Event, SuccessStory } from "@shared/schema";
import heroImage from "@assets/generated_images/Akkedis_Digital_hero_image_9b3d48b8.png";

export default function ClientSitePage() {
  const { subdomain } = useParams<{ subdomain: string }>();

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

  // Parse navigation JSON
  const navigation = site.navigation ? JSON.parse(site.navigation) : undefined;

  return (
    <div className="min-h-screen">
      <style>
        {`
          :root {
            --site-primary: ${site.primaryColor};
            --site-secondary: ${site.secondaryColor || site.primaryColor};
          }
        `}
      </style>

      <SiteHeader 
        siteName={site.name} 
        logoPath={site.logo || undefined}
        customNavigation={navigation}
        primaryColor={site.primaryColor || undefined}
        isDashboard={false} 
      />

      <HeroSection
        title={site.name}
        subtitle={site.tagline || "Empowering adults through education"}
        ctaText="View Programs"
        backgroundImage={heroImage}
        primaryColor={site.primaryColor || undefined}
        onCtaClick={() => console.log("View programs clicked")}
      />

      <div className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {site.description || "Welcome to our adult education program!"}
          </p>
        </div>
      </div>

      <CalendarSection 
        events={events.map(e => ({
          ...e,
          startDate: new Date(e.startDate).toISOString(),
          endDate: e.endDate ? new Date(e.endDate).toISOString() : null,
        }))} 
        primaryColor={site.primaryColor || undefined} 
      />

      <SuccessStoriesSection 
        stories={stories} 
        primaryColor={site.primaryColor || undefined} 
      />

      <SiteFooter />
    </div>
  );
}
