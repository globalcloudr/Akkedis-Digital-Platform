import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import type { Announcement } from "@shared/schema";

interface AnnouncementsSectionProps {
  announcements: Announcement[];
  primaryColor?: string;
}

export default function AnnouncementsSection({ 
  announcements, 
  primaryColor 
}: AnnouncementsSectionProps) {
  if (!announcements || announcements.length === 0) return null;

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ 
                backgroundColor: primaryColor ? `${primaryColor}20` : undefined,
              }}
            >
              <Bell 
                className="h-6 w-6"
                style={{ color: primaryColor || 'currentColor' }}
              />
            </div>
            <h2 className="text-3xl font-bold">Important Announcements</h2>
          </div>

          <div className="space-y-4">
            {announcements.map((announcement) => (
              <Card key={announcement.id} data-testid={`card-announcement-${announcement.id}`}>
                <CardHeader>
                  <CardTitle data-testid={`text-announcement-title-${announcement.id}`}>
                    {announcement.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p 
                    className="text-muted-foreground mb-4"
                    data-testid={`text-announcement-content-${announcement.id}`}
                  >
                    {announcement.content}
                  </p>
                  {announcement.link && announcement.linkText && (
                    <Button
                      variant="outline"
                      onClick={() => console.log(`Navigate to ${announcement.link}`)}
                      style={primaryColor ? {
                        borderColor: primaryColor,
                        color: primaryColor,
                      } : undefined}
                      data-testid={`button-announcement-link-${announcement.id}`}
                    >
                      {announcement.linkText}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
