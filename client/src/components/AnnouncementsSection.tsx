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
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div 
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5 blur-3xl"
        style={{ backgroundColor: primaryColor || '#ff6b00' }}
      />
      <div 
        className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-5 blur-3xl"
        style={{ backgroundColor: primaryColor || '#ff6b00' }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
              style={{ 
                backgroundColor: primaryColor ? `${primaryColor}15` : undefined,
              }}
            >
              <Bell 
                className="h-8 w-8"
                style={{ color: primaryColor || 'currentColor' }}
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Important Announcements</h2>
              <div 
                className="w-20 h-1 rounded-full mt-2"
                style={{ backgroundColor: primaryColor || '#ff6b00' }}
              />
            </div>
          </div>

          <div className="space-y-4">
            {announcements.map((announcement, index) => (
              <Card 
                key={announcement.id} 
                data-testid={`card-announcement-${announcement.id}`}
                className="hover-elevate relative overflow-hidden border-l-4"
                style={{
                  borderLeftColor: primaryColor || '#ff6b00',
                }}
              >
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
