import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Site } from "@shared/schema";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, FileText, Calendar, Star, GraduationCap, Megaphone, Menu as MenuIcon, LogOut, Layers, Image, ExternalLink } from "lucide-react";
import FeaturedProgramsManager from "@/components/admin/FeaturedProgramsManager";
import AnnouncementsManager from "@/components/admin/AnnouncementsManager";
import MissionEditor from "@/components/admin/MissionEditor";
import NavigationEditor from "@/components/admin/NavigationEditor";
import FooterMenuEditor from "@/components/admin/FooterMenuEditor";
import FooterSettingsEditor from "@/components/admin/FooterSettingsEditor";
import SuccessStoriesSettingsEditor from "@/components/admin/SuccessStoriesSettingsEditor";
import HeroImageEditor from "@/components/admin/HeroImageEditor";
import EnrollmentSettingsEditor from "@/components/admin/EnrollmentSettingsEditor";

export default function AdminDashboard() {
  const { toast } = useToast();
  const { user, isLoading, isAuthenticated } = useAuth();
  const [selectedSiteId, setSelectedSiteId] = useState<string>("");

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  // Fetch all sites
  const { data: sites } = useQuery<Site[]>({
    queryKey: ["/api/sites"],
    enabled: isAuthenticated,
  });

  // Set default site based on user's assigned site
  useEffect(() => {
    if (user?.siteId && !selectedSiteId) {
      setSelectedSiteId(user.siteId);
    } else if (sites && sites.length > 0 && !selectedSiteId && (user?.role === "admin" || user?.role === "akkedis_admin")) {
      setSelectedSiteId(sites[0].id);
    }
  }, [user, sites, selectedSiteId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-muted-foreground" data-testid="text-loading">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-muted-foreground" data-testid="text-redirecting">Redirecting to login...</p>
      </div>
    );
  }

  // Filter sites based on user role (accept both "admin" and "akkedis_admin")
  const isAdmin = user.role === "admin" || user.role === "akkedis_admin";
  const availableSites = isAdmin 
    ? sites 
    : sites?.filter(site => site.id === user.siteId);

  const currentSite = sites?.find(site => site.id === selectedSiteId);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold" data-testid="text-dashboard-title">
              Content Management
            </h1>
            {availableSites && availableSites.length > 1 && (
              <Select value={selectedSiteId} onValueChange={setSelectedSiteId}>
                <SelectTrigger className="w-64" data-testid="select-site">
                  <SelectValue placeholder="Select a site" />
                </SelectTrigger>
                <SelectContent>
                  {availableSites.map((site) => (
                    <SelectItem key={site.id} value={site.id} data-testid={`option-site-${site.subdomain}`}>
                      {site.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {availableSites && availableSites.length === 1 && (
              <p className="text-muted-foreground" data-testid="text-site-name">
                {currentSite?.name}
              </p>
            )}
            {currentSite && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(`/${currentSite.subdomain}`, '_blank')}
                data-testid="button-visit-site"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Visit Site
              </Button>
            )}
          </div>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground hidden sm:block" data-testid="text-user-email">
              {user.email}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.href = "/api/logout"}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Log Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!selectedSiteId ? (
          <Card>
            <CardHeader>
              <CardTitle>Welcome to Content Management</CardTitle>
              <CardDescription>Select a site above to start managing content</CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <Tabs defaultValue="programs" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-8 gap-2">
              <TabsTrigger value="programs" data-testid="tab-programs">
                <Star className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Programs</span>
              </TabsTrigger>
              <TabsTrigger value="announcements" data-testid="tab-announcements">
                <Megaphone className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Announcements</span>
              </TabsTrigger>
              <TabsTrigger value="mission" data-testid="tab-mission">
                <GraduationCap className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Mission</span>
              </TabsTrigger>
              <TabsTrigger value="navigation" data-testid="tab-navigation">
                <MenuIcon className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Navigation</span>
              </TabsTrigger>
              <TabsTrigger value="footer" data-testid="tab-footer">
                <Layers className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Footer</span>
              </TabsTrigger>
              <TabsTrigger value="hero" data-testid="tab-hero">
                <Image className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Hero Image</span>
              </TabsTrigger>
              <TabsTrigger value="content" data-testid="tab-content">
                <FileText className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Content</span>
              </TabsTrigger>
              <TabsTrigger value="events" data-testid="tab-events">
                <Calendar className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Events</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="programs">
              <FeaturedProgramsManager siteId={selectedSiteId} />
            </TabsContent>

            <TabsContent value="announcements">
              <AnnouncementsManager siteId={selectedSiteId} />
            </TabsContent>

            <TabsContent value="mission">
              <MissionEditor siteId={selectedSiteId} site={currentSite} />
            </TabsContent>

            <TabsContent value="navigation">
              <div className="space-y-6">
                <NavigationEditor siteId={selectedSiteId} site={currentSite} />
                <EnrollmentSettingsEditor siteId={selectedSiteId} site={currentSite} />
              </div>
            </TabsContent>

            <TabsContent value="footer">
              <div className="space-y-6">
                <FooterSettingsEditor siteId={selectedSiteId} site={currentSite} />
                <FooterMenuEditor siteId={selectedSiteId} site={currentSite} />
              </div>
            </TabsContent>

            <TabsContent value="hero">
              <HeroImageEditor siteId={selectedSiteId} site={currentSite} />
            </TabsContent>

            <TabsContent value="content">
              <SuccessStoriesSettingsEditor siteId={selectedSiteId} site={currentSite} />
            </TabsContent>

            <TabsContent value="events">
              <Card>
                <CardHeader>
                  <CardTitle>Events Calendar</CardTitle>
                  <CardDescription>Manage calendar events (Coming Soon)</CardDescription>
                </CardHeader>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}
