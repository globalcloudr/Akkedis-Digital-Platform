import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Calendar, Clock } from "lucide-react";
import type { ReactNode } from "react";

interface QuickLink {
  label: string;
  path: string;
}

interface InnerPageLayoutProps {
  children: ReactNode;
  primaryColor?: string;
  phone?: string;
  quickLinks?: QuickLink[];
  showContactCard?: boolean;
}

export default function InnerPageLayout({
  children,
  primaryColor,
  phone,
  quickLinks,
  showContactCard = true,
}: InnerPageLayoutProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content - Left Side (2/3) */}
        <div className="lg:col-span-2">
          {children}
        </div>

        {/* Sidebar - Right Side (1/3) */}
        <aside className="space-y-6">
          {/* Quick Links Card */}
          {quickLinks && quickLinks.length > 0 && (
            <Card data-testid="card-quick-links">
              <CardHeader>
                <CardTitle className="text-lg">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.path}
                    className="block px-4 py-2 rounded-md hover-elevate active-elevate-2 text-sm font-medium transition-colors"
                    style={primaryColor ? {
                      borderLeft: `3px solid ${primaryColor}`,
                    } : undefined}
                    data-testid={`link-quick-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </a>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Contact Information Card */}
          {showContactCard && (
            <Card data-testid="card-contact-info">
              <CardHeader>
                <CardTitle className="text-lg">Contact Us</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {phone && (
                  <div className="flex items-start gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ 
                        backgroundColor: primaryColor ? `${primaryColor}20` : undefined,
                      }}
                    >
                      <Phone 
                        className="h-5 w-5"
                        style={{ color: primaryColor || 'currentColor' }}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Phone</p>
                      <a 
                        href={`tel:${phone}`}
                        className="text-sm text-muted-foreground hover:text-foreground"
                        data-testid="link-sidebar-phone"
                      >
                        {phone}
                      </a>
                    </div>
                  </div>
                )}
                
                <div className="flex items-start gap-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ 
                      backgroundColor: primaryColor ? `${primaryColor}20` : undefined,
                    }}
                  >
                    <Mail 
                      className="h-5 w-5"
                      style={{ color: primaryColor || 'currentColor' }}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <a 
                      href="mailto:info@example.com"
                      className="text-sm text-muted-foreground hover:text-foreground"
                      data-testid="link-sidebar-email"
                    >
                      Get in Touch
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ 
                      backgroundColor: primaryColor ? `${primaryColor}20` : undefined,
                    }}
                  >
                    <Clock 
                      className="h-5 w-5"
                      style={{ color: primaryColor || 'currentColor' }}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Office Hours</p>
                    <p className="text-sm text-muted-foreground">
                      Mon-Fri: 8am - 5pm
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Call to Action Card */}
          <Card 
            className="border-2"
            style={primaryColor ? {
              borderColor: primaryColor,
              backgroundColor: `${primaryColor}10`,
            } : undefined}
            data-testid="card-cta"
          >
            <CardHeader>
              <CardTitle className="text-lg">Ready to Get Started?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Join thousands of students achieving their educational goals.
              </p>
              <Button
                className="w-full"
                style={primaryColor ? {
                  backgroundColor: primaryColor,
                  borderColor: primaryColor,
                } : undefined}
                data-testid="button-sidebar-enroll"
              >
                Enroll Now
              </Button>
              <Button
                variant="outline"
                className="w-full"
                data-testid="button-sidebar-schedule"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Schedule a Visit
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
