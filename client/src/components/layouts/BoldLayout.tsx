import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import FeaturedProgramsSection from "@/components/FeaturedProgramsSection";
import CalendarSection from "@/components/CalendarSection";
import SuccessStoriesSection from "@/components/SuccessStoriesSection";
import AnnouncementsSection from "@/components/AnnouncementsSection";
import ContentWithImageSection from "@/components/ContentWithImageSection";
import ClientFooter from "@/components/ClientFooter";
import type { Site, Event, SuccessStory, FeaturedProgram, Announcement, ContentSection } from "@shared/schema";
import heroImage from "@assets/generated_images/Akkedis_Digital_hero_image_9b3d48b8.png";

interface BoldLayoutProps {
  site: Site;
  subdomain: string;
  events: Event[];
  stories: SuccessStory[];
  programs: FeaturedProgram[];
  announcements: Announcement[];
  contentSections: ContentSection[];
}

export default function BoldLayout({
  site,
  subdomain,
  events,
  stories,
  programs,
  announcements,
  contentSections,
}: BoldLayoutProps) {
  let navigation;
  try {
    navigation = site.navigation ? JSON.parse(site.navigation) : undefined;
  } catch {
    navigation = undefined;
  }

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

      <div className="relative">
        <HeroSection
          title={site.name}
          subtitle={site.tagline || "Empowering adults through education"}
          ctaText="Explore Our Programs"
          backgroundImage={heroImage}
          primaryColor={site.primaryColor || undefined}
          onCtaClick={() => console.log("View programs clicked")}
        />

        <div className="absolute -bottom-24 left-0 right-0 z-10">
          <div className="container mx-auto px-4">
            {announcements.length > 0 && (
              <AnnouncementsSection 
                announcements={announcements} 
                primaryColor={site.primaryColor || undefined}
              />
            )}
          </div>
        </div>
      </div>

      <div className="pt-32">
        <SuccessStoriesSection 
          stories={stories} 
          primaryColor={site.primaryColor || undefined}
          backgroundImage={site.successStoriesBackgroundImage || undefined}
        />
      </div>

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

      {contentSections.map((section) => (
        <ContentWithImageSection 
          key={section.id}
          section={section} 
          primaryColor={site.primaryColor || undefined}
        />
      ))}

      <CalendarSection 
        events={events.map(e => ({
          ...e,
          startDate: new Date(e.startDate).toISOString(),
          endDate: e.endDate ? new Date(e.endDate).toISOString() : null,
        }))} 
        primaryColor={site.primaryColor || undefined} 
      />

      <ClientFooter site={site} />
    </div>
  );
}
