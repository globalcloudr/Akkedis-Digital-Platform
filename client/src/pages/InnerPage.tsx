import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import SiteHeader from "@/components/SiteHeader";
import InnerPageLayout from "@/components/InnerPageLayout";
import ClientFooter from "@/components/ClientFooter";
import type { Site } from "@shared/schema";

interface InnerPageProps {
  pageTitle?: string;
}

export default function InnerPage({ pageTitle = "Page" }: InnerPageProps) {
  const { subdomain } = useParams<{ subdomain: string }>();

  // Fetch site data
  const { data: site, isLoading: siteLoading } = useQuery<Site>({
    queryKey: [`/api/sites/${subdomain}`],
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

  // Generate quick links from navigation
  const quickLinks = navigation?.slice(1, 6).map((item: { label: string; path: string }) => ({
    label: item.label,
    path: item.path,
  })) || [];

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

      <InnerPageLayout
        primaryColor={site.primaryColor || undefined}
        phone={site.phone || undefined}
        quickLinks={quickLinks}
      >
        {/* Main Content Area */}
        <div className="space-y-6">
          <div>
            <h1 
              className="text-4xl font-bold mb-4"
              style={{ color: site.primaryColor || undefined }}
              data-testid="text-page-title"
            >
              {pageTitle}
            </h1>
            <div 
              className="h-1 w-24 rounded-full mb-6"
              style={{ backgroundColor: site.primaryColor || undefined }}
            />
          </div>

          {/* Placeholder content - will be replaced with actual content */}
          <div className="prose max-w-none">
            <p className="text-lg text-muted-foreground mb-6">
              This is a sample inner page. Content will be added here based on the specific page requirements.
            </p>

            <div className="bg-muted/30 rounded-lg p-8 text-center">
              <p className="text-muted-foreground">
                Content area - Ready for your information
              </p>
            </div>
          </div>
        </div>
      </InnerPageLayout>

      <ClientFooter site={site} />
    </div>
  );
}
