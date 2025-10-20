import { Link } from "wouter";
import type { Site } from "@shared/schema";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

interface ClientFooterProps {
  site: Site;
}

export default function ClientFooter({ site }: ClientFooterProps) {
  const navigation = site.navigation ? JSON.parse(site.navigation) : [];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Contact Information */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3 text-sm">
              {site.phone && (
                <div className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <a 
                    href={`tel:${site.phone}`} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-footer-phone"
                  >
                    {site.phone}
                  </a>
                </div>
              )}
              {site.address && (
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{site.address}</span>
                </div>
              )}
              {site.email && (
                <div className="flex items-start gap-2">
                  <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <a 
                    href={`mailto:${site.email}`} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-footer-email"
                  >
                    {site.email}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {navigation.slice(0, 6).map((item: { label: string; path: string }, index: number) => (
                <li key={index}>
                  <Link
                    href={item.path}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About & Social */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Connect With Us</h3>
            {site.description && (
              <p className="text-sm text-muted-foreground mb-4">{site.description}</p>
            )}
            
            {/* Social Media Links */}
            {(site.facebookUrl || site.twitterUrl || site.instagramUrl || site.linkedinUrl) && (
              <div className="flex gap-3 mt-4">
                {site.facebookUrl && (
                  <a
                    href={site.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Facebook"
                    data-testid="link-footer-facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                )}
                {site.twitterUrl && (
                  <a
                    href={site.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Twitter"
                    data-testid="link-footer-twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                )}
                {site.instagramUrl && (
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Instagram"
                    data-testid="link-footer-instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                )}
                {site.linkedinUrl && (
                  <a
                    href={site.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="LinkedIn"
                    data-testid="link-footer-linkedin"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Copyright & Admin Link */}
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} {site.name}. All rights reserved.</p>
          <p className="mt-2">
            <Link href="/admin" className="hover:text-foreground transition-colors" data-testid="link-admin-login">
              Admin Login
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
