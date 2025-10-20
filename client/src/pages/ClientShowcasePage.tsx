import { useQuery } from "@tanstack/react-query";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import type { Site } from "@shared/schema";

export default function ClientShowcasePage() {
  const { data: sites = [], isLoading } = useQuery<Site[]>({
    queryKey: ['/api/sites'],
  });

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      
      <main className="flex-1">
        <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h1 className="text-4xl font-bold mb-6 md:text-5xl">
                Our Clients
              </h1>
              <p className="text-lg text-muted-foreground">
                We're proud to partner with leading California Adult Education institutions, 
                helping them reach and serve their communities through modern digital solutions.
              </p>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading client sites...</p>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
                {sites.map((site) => (
                  <Card 
                    key={site.id} 
                    className="hover-elevate flex flex-col"
                    data-testid={`card-client-${site.subdomain}`}
                  >
                    <CardHeader className="pb-4">
                      <div 
                        className="h-24 flex items-center justify-center bg-muted/50 rounded-lg mb-4 p-4"
                        style={{ 
                          borderTop: `4px solid ${site.primaryColor}`,
                        }}
                      >
                        {site.logo ? (
                          <img 
                            src={site.logo} 
                            alt={site.name}
                            className="max-h-20 max-w-full object-contain"
                            data-testid={`img-client-logo-${site.subdomain}`}
                          />
                        ) : (
                          <div 
                            className="text-2xl font-bold"
                            style={{ color: site.primaryColor || '#ff6b00' }}
                          >
                            {site.name}
                          </div>
                        )}
                      </div>
                      <h3 
                        className="text-xl font-bold"
                        data-testid={`text-client-name-${site.subdomain}`}
                      >
                        {site.name}
                      </h3>
                      {site.tagline && (
                        <p 
                          className="text-sm text-muted-foreground italic"
                          data-testid={`text-client-tagline-${site.subdomain}`}
                        >
                          "{site.tagline}"
                        </p>
                      )}
                    </CardHeader>
                    
                    <CardContent className="flex-1">
                      <p 
                        className="text-sm text-muted-foreground"
                        data-testid={`text-client-description-${site.subdomain}`}
                      >
                        {site.description || "Empowering adults through quality education programs."}
                      </p>
                    </CardContent>

                    <CardFooter className="flex gap-2 pt-4">
                      <Button
                        variant="default"
                        className="flex-1"
                        onClick={() => window.location.href = `/client/${site.subdomain}`}
                        data-testid={`button-visit-site-${site.subdomain}`}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Visit Site
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}

            {!isLoading && sites.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No client sites available at this time.</p>
              </div>
            )}
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Join Our Client Family?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let us help your institution reach more students and streamline your digital presence.
            </p>
            <Button 
              size="lg"
              onClick={() => window.location.href = '/#contact'}
              data-testid="button-get-started-cta"
            >
              Get Started Today
            </Button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
