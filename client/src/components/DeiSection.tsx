import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import type { DeiInitiative } from "@shared/schema";

interface DeiSectionProps {
  initiatives: DeiInitiative[];
  primaryColor?: string;
}

export default function DeiSection({ initiatives, primaryColor }: DeiSectionProps) {
  if (!initiatives || initiatives.length === 0) return null;

  const publishedInitiatives = initiatives
    .filter(i => i.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge 
            variant="secondary" 
            className="mb-4 text-sm"
            style={primaryColor ? {
              backgroundColor: `${primaryColor}20`,
              color: primaryColor,
            } : undefined}
          >
            Diversity, Equity & Inclusion
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Building an Inclusive Community
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We are committed to creating a welcoming and inclusive environment where all students, 
            faculty, and staff can thrive and succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {publishedInitiatives.map((initiative) => (
            <Card 
              key={initiative.id}
              className="hover-elevate transition-all duration-300 overflow-hidden"
              data-testid={`card-dei-${initiative.id}`}
            >
              {initiative.image && (
                <div className="aspect-video w-full overflow-hidden">
                  <img 
                    src={initiative.image} 
                    alt={initiative.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{initiative.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-4">
                  {initiative.description}
                </p>
                
                {initiative.link && (
                  <Button 
                    asChild 
                    variant="outline"
                    className="w-full"
                    data-testid={`button-dei-link-${initiative.id}`}
                  >
                    <a 
                      href={initiative.link}
                      className="flex items-center justify-center gap-2"
                      aria-label={`Learn more about ${initiative.title}`}
                    >
                      Learn More
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
