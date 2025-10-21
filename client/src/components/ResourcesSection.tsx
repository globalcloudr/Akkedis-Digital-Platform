import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import * as LucideIcons from "lucide-react";
import { Phone, Mail, ExternalLink } from "lucide-react";
import type { Resource } from "@shared/schema";

interface ResourcesSectionProps {
  resources: Resource[];
  primaryColor?: string;
}

export default function ResourcesSection({ resources, primaryColor }: ResourcesSectionProps) {
  if (!resources || resources.length === 0) return null;

  const publishedResources = resources.filter(r => r.published).sort((a, b) => a.displayOrder - b.displayOrder);
  
  const categories = Array.from(new Set(publishedResources.map(r => r.category)));
  
  const categoryLabels: Record<string, string> = {
    "mental-health": "Mental Health & Wellness",
    "student-support": "Student Support",
    "academic": "Academic Resources",
    "career": "Career Services"
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Student Resources & Support</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're here to support your success with comprehensive resources and services
          </p>
        </div>

        {categories.length > 1 ? (
          <Tabs defaultValue={categories[0]} className="max-w-6xl mx-auto">
            <TabsList className="grid w-full mb-8" style={{ gridTemplateColumns: `repeat(${categories.length}, 1fr)` }}>
              {categories.map(category => (
                <TabsTrigger 
                  key={category} 
                  value={category}
                  data-testid={`tab-resource-category-${category}`}
                >
                  {categoryLabels[category] || category}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {categories.map(category => (
              <TabsContent key={category} value={category}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {publishedResources
                    .filter(r => r.category === category)
                    .map(resource => (
                      <ResourceCard 
                        key={resource.id} 
                        resource={resource} 
                        primaryColor={primaryColor}
                      />
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {publishedResources.map(resource => (
              <ResourceCard 
                key={resource.id} 
                resource={resource} 
                primaryColor={primaryColor}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ResourceCard({ resource, primaryColor }: { resource: Resource; primaryColor?: string }) {
  const IconComponent = resource.icon && LucideIcons[resource.icon as keyof typeof LucideIcons] as React.ComponentType<{ className?: string }>;
  
  return (
    <Card 
      className="hover-elevate transition-all duration-300"
      data-testid={`card-resource-${resource.id}`}
    >
      <CardHeader>
        <div className="flex items-start gap-4">
          {IconComponent && (
            <div 
              className="p-3 rounded-lg shrink-0 flex items-center justify-center"
              style={{ 
                backgroundColor: primaryColor ? `${primaryColor}15` : 'hsl(var(--primary) / 0.1)',
                color: primaryColor || 'hsl(var(--primary))'
              }}
            >
              <IconComponent className="w-6 h-6" />
            </div>
          )}
          <CardTitle className="text-xl">{resource.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{resource.description}</p>
        
        <div className="flex flex-col gap-2">
          {resource.phone && (
            <a 
              href={`tel:${resource.phone}`} 
              className="flex items-center gap-2 text-sm hover:underline"
              data-testid={`link-resource-phone-${resource.id}`}
              aria-label={`Call ${resource.title}`}
            >
              <Phone className="w-4 h-4" />
              {resource.phone}
            </a>
          )}
          
          {resource.email && (
            <a 
              href={`mailto:${resource.email}`} 
              className="flex items-center gap-2 text-sm hover:underline"
              data-testid={`link-resource-email-${resource.id}`}
              aria-label={`Email ${resource.title}`}
            >
              <Mail className="w-4 h-4" />
              {resource.email}
            </a>
          )}
          
          {resource.link && (
            <Button 
              asChild 
              variant="outline" 
              className="mt-2"
              data-testid={`button-resource-link-${resource.id}`}
            >
              <a 
                href={resource.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
                aria-label={`Visit ${resource.title} website`}
              >
                Learn More
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
