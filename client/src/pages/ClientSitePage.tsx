import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { useEffect } from "react";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import FeaturedProgramsSection from "@/components/FeaturedProgramsSection";
import CalendarSection from "@/components/CalendarSection";
import SuccessStoriesSection from "@/components/SuccessStoriesSection";
import AnnouncementsSection from "@/components/AnnouncementsSection";
import ContentWithImageSection from "@/components/ContentWithImageSection";
import QuickLinksSection from "@/components/QuickLinksSection";
import ResourcesSection from "@/components/ResourcesSection";
import DeiSection from "@/components/DeiSection";
import ClientFooter from "@/components/ClientFooter";
import type { Site, Event, SuccessStory, FeaturedProgram, Announcement, ContentSection, QuickLink, Resource, DeiInitiative } from "@shared/schema";
import heroImage from "@assets/generated_images/Akkedis_Digital_hero_image_9b3d48b8.png";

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

  // Fetch quick links
  const { data: quickLinks = [] } = useQuery<QuickLink[]>({
    queryKey: [`/api/sites/${site?.id}/quick-links`],
    enabled: !!site?.id,
  });

  // Fetch resources
  const { data: resources = [] } = useQuery<Resource[]>({
    queryKey: [`/api/sites/${site?.id}/resources`],
    enabled: !!site?.id,
  });

  // Fetch DEI initiatives
  const { data: deiInitiatives = [] } = useQuery<DeiInitiative[]>({
    queryKey: [`/api/sites/${site?.id}/dei-initiatives`],
    enabled: !!site?.id,
  });

  // Update page title and meta tags for SEO
  useEffect(() => {
    if (site) {
      // Set page title
      document.title = `${site.name} - ${site.tagline || 'Adult Education'}`;
      
      // Set meta description
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      const descriptionContent = site.description || 
        `${site.name} offers diverse adult education programs including ESL, high school diploma, career training, and enrichment classes. ${site.tagline || ''}`;
      metaDescription.setAttribute('content', descriptionContent);
      
      // Set Open Graph tags for social media sharing
      const ogTags = [
        { property: 'og:title', content: site.name },
        { property: 'og:description', content: descriptionContent },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: site.name },
      ];
      
      ogTags.forEach(({ property, content }) => {
        let tag = document.querySelector(`meta[property="${property}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute('property', property);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', content);
      });
      
      // Set Twitter Card tags
      const twitterTags = [
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: site.name },
        { name: 'twitter:description', content: descriptionContent },
      ];
      
      twitterTags.forEach(({ name, content }) => {
        let tag = document.querySelector(`meta[name="${name}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute('name', name);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', content);
      });
    }
  }, [site]);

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
        phone={site.phone || undefined}
        facebookUrl={site.facebookUrl || undefined}
        twitterUrl={site.twitterUrl || undefined}
        instagramUrl={site.instagramUrl || undefined}
        linkedinUrl={site.linkedinUrl || undefined}
        subdomain={subdomain}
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

      {site.missionHeadline && site.missionStatement && (
        <MissionSection
          logo={site.logo || undefined}
          siteName={site.name}
          headline={site.missionHeadline}
          statement={site.missionStatement}
          primaryColor={site.primaryColor || undefined}
        />
      )}

      <FeaturedProgramsSection 
        programs={programs} 
        primaryColor={site.primaryColor || undefined}
      />

      <QuickLinksSection 
        links={quickLinks} 
        primaryColor={site.primaryColor || undefined}
      />

      <AnnouncementsSection 
        announcements={announcements} 
        primaryColor={site.primaryColor || undefined}
      />

      <ResourcesSection 
        resources={resources} 
        primaryColor={site.primaryColor || undefined}
      />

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
        backgroundImage={site.successStoriesBackgroundImage || undefined}
      />

      {contentSections.map((section) => (
        <ContentWithImageSection 
          key={section.id}
          section={section} 
          primaryColor={site.primaryColor || undefined}
        />
      ))}

      <DeiSection 
        initiatives={deiInitiatives} 
        primaryColor={site.primaryColor || undefined}
      />

      <ClientFooter site={site} />
    </div>
  );
}
