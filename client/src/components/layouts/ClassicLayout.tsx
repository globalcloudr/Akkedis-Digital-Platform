import SiteHeader from "@/components/SiteHeader";
import MissionSection from "@/components/MissionSection";
import FeaturedProgramsSection from "@/components/FeaturedProgramsSection";
import CalendarSection from "@/components/CalendarSection";
import SuccessStoriesSection from "@/components/SuccessStoriesSection";
import AnnouncementsSection from "@/components/AnnouncementsSection";
import ContentWithImageSection from "@/components/ContentWithImageSection";
import ClientFooter from "@/components/ClientFooter";
import type { Site, Event, SuccessStory, FeaturedProgram, Announcement, ContentSection } from "@shared/schema";

interface ClassicLayoutProps {
  site: Site;
  subdomain: string;
  events: Event[];
  stories: SuccessStory[];
  programs: FeaturedProgram[];
  announcements: Announcement[];
  contentSections: ContentSection[];
}

export default function ClassicLayout({
  site,
  subdomain,
  events,
  stories,
  programs,
  announcements,
  contentSections,
}: ClassicLayoutProps) {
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

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8 text-center py-12 border-b">
          <h1 className="text-4xl font-bold mb-4">{site.name}</h1>
          {site.tagline && (
            <p className="text-xl text-muted-foreground">{site.tagline}</p>
          )}
        </div>

        {site.missionHeadline && site.missionStatement && (
          <div className="mb-12">
            <MissionSection
              logo={site.logo || undefined}
              siteName={site.name}
              headline={site.missionHeadline}
              statement={site.missionStatement}
              primaryColor={site.primaryColor || undefined}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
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

            <SuccessStoriesSection 
              stories={stories} 
              primaryColor={site.primaryColor || undefined}
              backgroundImage={site.successStoriesBackgroundImage || undefined}
            />
          </div>

          <aside className="space-y-6">
            <AnnouncementsSection 
              announcements={announcements} 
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
          </aside>
        </div>
      </div>

      <ClientFooter site={site} />
    </div>
  );
}
