import { Link } from "wouter";
import type { Site } from "@shared/schema";
import { Phone, MapPin } from "lucide-react";
import wascLogo from "@assets/wacs-logo-1_1760985462483.png";

interface ClientFooterProps {
  site: Site;
}

export default function ClientFooter({ site }: ClientFooterProps) {
  // Default footer menu items if not configured
  const defaultFooterMenu = [
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Terms and Conditions", path: "/terms" },
    { label: "Uniform Complaint Procedures", path: "/complaints" },
    { label: "WIOA Title I - Equal Opportunity Training Provider", path: "/wioa" },
  ];

  const footerMenu = site.footerMenu 
    ? JSON.parse(site.footerMenu) 
    : defaultFooterMenu;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-primary/5 mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Logo, Description & Contact - Left Side (5 columns) */}
          <div className="md:col-span-5">
            {site.logo && (
              <div className="mb-4">
                <img 
                  src={site.logo} 
                  alt={`${site.name} logo`} 
                  className="h-16 object-contain"
                  data-testid="img-footer-logo"
                />
              </div>
            )}
            
            {site.description && (
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                {site.description}
              </p>
            )}
            
            <div className="space-y-3 text-sm">
              {site.phone && (
                <div className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                  <a 
                    href={`tel:${site.phone}`} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-footer-phone"
                  >
                    {site.phone}
                  </a>
                </div>
              )}
              {site.email && (
                <div className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary opacity-0" />
                  <a 
                    href={`mailto:${site.email}`} 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-footer-email"
                  >
                    {site.email}
                  </a>
                </div>
              )}
              {site.address && (
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span className="text-muted-foreground">{site.address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Footer Menu Links - Middle (5 columns) */}
          <div className="md:col-span-5">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Important Links</h3>
            <ul className="space-y-2 text-sm">
              {footerMenu.map((item: { label: string; path: string }, index: number) => (
                <li key={index}>
                  <Link
                    href={item.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`link-footer-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* WASC Accreditation - Right Side (2 columns) */}
          <div className="md:col-span-2">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Accredited By</h3>
            <div className="flex flex-col gap-3">
              <img 
                src={wascLogo} 
                alt="WASC Accrediting Commission for Schools" 
                className="w-full max-w-[150px] object-contain"
                data-testid="img-wasc-logo"
              />
            </div>
          </div>
        </div>

        {/* Legal Text Section */}
        {site.footerLegalText && (
          <div className="mt-8 pt-6 border-t border-primary/10">
            <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line">
              {site.footerLegalText}
            </p>
          </div>
        )}

        {/* Bottom Bar - Copyright & Admin Link */}
        <div className="mt-8 pt-6 border-t border-primary/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {currentYear} {site.name}. All rights reserved.</p>
            <Link 
              href="/admin" 
              className="hover:text-primary transition-colors text-xs"
              data-testid="link-admin-login"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
