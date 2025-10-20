import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Clock } from "lucide-react";
import { format } from "date-fns";

interface CalendarEvent {
  id: string;
  title: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  location: string | null;
  category: string | null;
}

interface CalendarSectionProps {
  events: CalendarEvent[];
  primaryColor?: string;
}

export default function CalendarSection({ events, primaryColor = "#ff6b00" }: CalendarSectionProps) {
  const formatEventDate = (date: string) => {
    return format(new Date(date), "MMMM d, yyyy 'at' h:mm a");
  };

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar className="h-8 w-8" style={{ color: primaryColor }} />
            <h2 className="text-3xl font-bold md:text-4xl">
              Upcoming Events
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us for workshops, orientations, and community events
          </p>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No upcoming events at this time. Check back soon!</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {events.map((event) => (
              <Card key={event.id} className="hover-elevate" data-testid={`card-event-${event.id}`}>
                <CardHeader>
                  {event.category && (
                    <div 
                      className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 w-fit"
                      style={{ 
                        backgroundColor: `${primaryColor}20`,
                        color: primaryColor 
                      }}
                      data-testid={`badge-category-${event.id}`}
                    >
                      {event.category}
                    </div>
                  )}
                  <h3 className="text-xl font-bold" data-testid={`text-event-title-${event.id}`}>
                    {event.title}
                  </h3>
                </CardHeader>
                <CardContent className="space-y-3">
                  {event.description && (
                    <p className="text-sm text-muted-foreground" data-testid={`text-event-description-${event.id}`}>
                      {event.description}
                    </p>
                  )}
                  <div className="flex items-start gap-2 text-sm">
                    <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: primaryColor }} />
                    <span data-testid={`text-event-date-${event.id}`}>
                      {formatEventDate(event.startDate)}
                    </span>
                  </div>
                  {event.location && (
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: primaryColor }} />
                      <span data-testid={`text-event-location-${event.id}`}>
                        {event.location}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
