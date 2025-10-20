import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

interface SuccessStory {
  id: string;
  studentName: string;
  story: string;
  image: string | null;
  program: string | null;
  year: number | null;
  quote: string | null;
}

interface SuccessStoriesSectionProps {
  stories: SuccessStory[];
  primaryColor?: string;
}

export default function SuccessStoriesSection({ stories, primaryColor = "#ff6b00" }: SuccessStoriesSectionProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold md:text-4xl mb-4">
            Student Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Read about the inspiring journeys of our students and alumni
          </p>
        </div>

        {stories.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Success stories coming soon!</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
            {stories.map((story) => (
              <Card key={story.id} className="hover-elevate" data-testid={`card-story-${story.id}`}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={story.image || undefined} alt={story.studentName} />
                      <AvatarFallback 
                        style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}
                      >
                        {getInitials(story.studentName)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-xl font-bold" data-testid={`text-story-name-${story.id}`}>
                        {story.studentName}
                      </h3>
                      {story.program && (
                        <p className="text-sm text-muted-foreground" data-testid={`text-story-program-${story.id}`}>
                          {story.program} {story.year && `• ${story.year}`}
                        </p>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {story.quote && (
                    <div className="relative pl-6 border-l-4" style={{ borderColor: primaryColor }}>
                      <Quote className="h-5 w-5 absolute -left-2 -top-1" style={{ color: primaryColor }} />
                      <p className="italic text-muted-foreground" data-testid={`text-story-quote-${story.id}`}>
                        "{story.quote}"
                      </p>
                    </div>
                  )}
                  <p className="text-sm" data-testid={`text-story-content-${story.id}`}>
                    {story.story}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
