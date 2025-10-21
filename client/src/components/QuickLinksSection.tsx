import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import * as LucideIcons from "lucide-react";
import type { QuickLink } from "@shared/schema";

interface QuickLinksSectionProps {
  links: QuickLink[];
  primaryColor?: string;
}

export default function QuickLinksSection({ links, primaryColor }: QuickLinksSectionProps) {
  if (!links || links.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Quick Links</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fast access to the most common tasks and resources you need
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {links
            .filter(link => link.published)
            .sort((a, b) => a.displayOrder - b.displayOrder)
            .map((link) => {
              const IconComponent = link.icon && LucideIcons[link.icon as keyof typeof LucideIcons] as React.ComponentType<{ className?: string }>;
              
              return (
                <Card 
                  key={link.id} 
                  className="hover-elevate transition-all duration-300"
                  data-testid={`card-quicklink-${link.id}`}
                >
                  <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                    {IconComponent && (
                      <div 
                        className="p-4 rounded-full flex items-center justify-center"
                        style={{ 
                          backgroundColor: primaryColor ? `${primaryColor}15` : 'hsl(var(--primary) / 0.1)',
                          color: primaryColor || 'hsl(var(--primary))'
                        }}
                      >
                        <IconComponent className="w-8 h-8" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{link.title}</h3>
                      {link.description && (
                        <p className="text-sm text-muted-foreground mb-4">
                          {link.description}
                        </p>
                      )}
                    </div>
                    <Button
                      asChild
                      variant="default"
                      className="w-full"
                      style={primaryColor ? {
                        backgroundColor: primaryColor,
                        borderColor: primaryColor,
                      } : undefined}
                      data-testid={`button-quicklink-${link.id}`}
                    >
                      <a href={link.link} aria-label={`Go to ${link.title}`}>
                        Get Started
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
        </div>
      </div>
    </section>
  );
}
