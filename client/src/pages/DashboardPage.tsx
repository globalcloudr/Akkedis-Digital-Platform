import SiteHeader from "@/components/SiteHeader";
import ClientSiteCard from "@/components/ClientSiteCard";
import { Button } from "@/components/ui/button";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import campusImage from "@assets/generated_images/Education_campus_building_exterior_b218f45b.png";
import classroomImage from "@assets/generated_images/Adult_education_classroom_scene_d15712e7.png";

const mockSites = [
  {
    id: "1",
    siteName: "Berkeley Adult School",
    url: "berkeley-adult.edu",
    status: "published" as const,
    lastEdited: "2 days ago",
    thumbnail: campusImage,
  },
  {
    id: "2",
    siteName: "Santa Clara Adult Education",
    url: "santaclara-adult.edu",
    status: "published" as const,
    lastEdited: "1 week ago",
    thumbnail: classroomImage,
  },
  {
    id: "3",
    siteName: "South Bay Consortium",
    url: "southbay-consortium.edu",
    status: "published" as const,
    lastEdited: "3 days ago",
    thumbnail: campusImage,
  },
  {
    id: "4",
    siteName: "New School Site",
    url: "newschool.edu",
    status: "draft" as const,
    lastEdited: "Today",
  },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSites = mockSites.filter((site) =>
    site.siteName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader siteName="Akkedis Digital Platform" isDashboard={true} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Client Sites</h1>
              <p className="text-muted-foreground">
                Manage all your client websites from one place
              </p>
            </div>
            <Button
              size="lg"
              onClick={() => console.log("Create new site")}
              data-testid="button-create-site"
            >
              <Plus className="mr-2 h-5 w-5" />
              Create New Site
            </Button>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search sites..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-sites"
            />
          </div>
        </div>

        {filteredSites.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No sites found</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredSites.map((site) => (
              <ClientSiteCard
                key={site.id}
                siteName={site.siteName}
                url={site.url}
                status={site.status}
                lastEdited={site.lastEdited}
                thumbnail={site.thumbnail}
                onEdit={() => console.log(`Edit ${site.siteName}`)}
                onPreview={() => console.log(`Preview ${site.siteName}`)}
                onDelete={() => console.log(`Delete ${site.siteName}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
