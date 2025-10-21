import SiteHeader from "@/components/SiteHeader";
import MissionSection from "@/components/MissionSection";
import FeaturedProgramsSection from "@/components/FeaturedProgramsSection";
import CalendarSection from "@/components/CalendarSection";
import SuccessStoriesSection from "@/components/SuccessStoriesSection";
import AnnouncementsSection from "@/components/AnnouncementsSection";
import ContentWithImageSection from "@/components/ContentWithImageSection";
import ClientFooter from "@/components/ClientFooter";
import type { Site, Event, SuccessStory, FeaturedProgram, Announcement, ContentSection } from "@shared/schema";

interface MinimalLayoutProps {
  site: Site;
  subdomain: string;
  events: Event[];
  stories: SuccessStory[];
  programs: FeaturedProgram[];
  announcements: Announcement[];
  contentSections: ContentSection[];
}

export default function MinimalLayout({
  site,
  subdomain,
  events,
  stories,
  programs,
  announcements,
  contentSections,
}: MinimalLayoutProps) {
  let navigation;
  try {
    navigation = site.navigation ? JSON.parse(site.navigation) : undefined;
  } catch {
    navigation = undefined;
  }

  return (
    <div className="min-h-screen bg-background">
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

      <div className="container mx-auto px-6 max-w-4xl">
        <div className="py-24 text-center border-b mb-16">
          <h1 className="text-5xl font-bold mb-6 tracking-tight">{site.name}</h1>
          {site.tagline && (
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {site.tagline}
            </p>
          )}
        </div>

        <div className="space-y-24 mb-24">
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

          <AnnouncementsSection 
            announcements={announcements} 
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

          <SuccessStoriesSection 
            stories={stories} 
            primaryColor={site.primaryColor || undefined}
            backgroundImage={site.successStoriesBackgroundImage || undefined}
          />
        </div>
      </div>

      <ClientFooter site={site} />
    </div>
  );
}
