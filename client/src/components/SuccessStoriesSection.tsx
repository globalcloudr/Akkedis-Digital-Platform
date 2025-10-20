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
  backgroundImage?: string;
}

export default function SuccessStoriesSection({ 
  stories, 
  primaryColor = "#ff6b00",
  backgroundImage 
}: SuccessStoriesSectionProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Image/Gradient */}
      {backgroundImage ? (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
        </>
      ) : (
        <>
          {/* Gradient Background */}
          <div 
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${primaryColor}12 0%, ${primaryColor}05 50%, ${primaryColor}12 100%)`
            }}
          />
          {/* Decorative Elements */}
          <div 
            className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: primaryColor }}
          />
          <div 
            className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: primaryColor }}
          />
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-5 blur-2xl"
            style={{ backgroundColor: primaryColor }}
          />
        </>
      )}
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-12 text-center">
          <div className="inline-block">
            <h2 
              className="text-3xl font-bold md:text-4xl mb-4"
              style={{ color: backgroundImage ? 'white' : undefined }}
            >
              Student Success Stories
            </h2>
            <div 
              className="w-32 h-1 rounded-full mx-auto"
              style={{ backgroundColor: primaryColor }}
            />
          </div>
          <p 
            className={`text-lg max-w-2xl mx-auto mt-4 ${backgroundImage ? 'text-white/90' : 'text-muted-foreground'}`}
          >
            Read about the inspiring journeys of our students and alumni
          </p>
        </div>

        {stories.length === 0 ? (
          <div className="text-center py-12">
            <p className={backgroundImage ? 'text-white/70' : 'text-muted-foreground'}>
              Success stories coming soon!
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
            {stories.map((story) => (
              <Card 
                key={story.id} 
                className="hover-elevate backdrop-blur-sm shadow-2xl relative overflow-hidden" 
                data-testid={`card-story-${story.id}`}
                style={backgroundImage ? {
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                } : undefined}
              >
                {/* Decorative top accent */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: primaryColor }}
                />
                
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
    </section>
  );
}
