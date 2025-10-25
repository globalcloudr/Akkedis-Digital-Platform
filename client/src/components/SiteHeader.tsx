import { Button } from "@/components/ui/button";
import { Menu, Phone, Calendar, Mail, LogIn } from "lucide-react";
import { SiFacebook, SiX, SiInstagram, SiLinkedin } from "react-icons/si";
import { useState } from "react";
import { Link } from "wouter";
import defaultLogo from "@assets/akkedis 2_1760969721099.png";

interface NavItem {
  label: string;
  path: string;
}

interface SiteHeaderProps {
  siteName?: string;
  logoPath?: string;
  isDashboard?: boolean;
  customNavigation?: NavItem[];
  primaryColor?: string;
  phone?: string;
  facebookUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  subdomain?: string;
  enrollmentUrl?: string;
  onMenuClick?: () => void;
}

export default function SiteHeader({
  siteName = "Akkedis Digital",
  logoPath,
  isDashboard = false,
  customNavigation,
  primaryColor,
  phone,
  facebookUrl,
  twitterUrl,
  instagramUrl,
  linkedinUrl,
  subdomain,
  enrollmentUrl,
  onMenuClick,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const defaultNavItems = isDashboard
    ? [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Sites", path: "/dashboard" },
        { label: "Templates", path: "/templates" },
        { label: "Settings", path: "/dashboard" }
      ]
    : [
        { label: "Home", path: "/" },
        { label: "Services", path: "/#services" },
        { label: "Clients", path: "/clients" },
        { label: "Pricing", path: "/pricing" },
        { label: "About", path: "/#about" },
        { label: "Contact", path: "/#contact" }
      ];

  // Transform navigation paths for client sites
  const navItems = customNavigation && subdomain
    ? customNavigation.map(item => ({
        ...item,
        path: item.path === '/' ? `/client/${subdomain}` : `/client/${subdomain}${item.path}`
      }))
    : customNavigation || defaultNavItems;

  const hasTopBar = customNavigation && (phone || facebookUrl || twitterUrl || instagramUrl || linkedinUrl);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {hasTopBar && (
        <div className="border-b bg-muted/30">
          <div className="container mx-auto flex h-10 items-center justify-between px-4 text-sm">
            <div className="flex items-center gap-4">
              {phone && (
                <a 
                  href={`tel:${phone}`} 
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-phone"
                >
                  <Phone className="h-4 w-4" />
                  <span className="hidden sm:inline">{phone}</span>
                </a>
              )}
              <div className="flex items-center gap-3">
                {facebookUrl && (
                  <a 
                    href={facebookUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-facebook"
                  >
                    <SiFacebook className="h-4 w-4" />
                  </a>
                )}
                {twitterUrl && (
                  <a 
                    href={twitterUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-twitter"
                  >
                    <SiX className="h-4 w-4" />
                  </a>
                )}
                {instagramUrl && (
                  <a 
                    href={instagramUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-instagram"
                  >
                    <SiInstagram className="h-4 w-4" />
                  </a>
                )}
                {linkedinUrl && (
                  <a 
                    href={linkedinUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-linkedin"
                  >
                    <SiLinkedin className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-4">
              <Link 
                href="/calendar" 
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-calendar"
              >
                <Calendar className="h-4 w-4" />
                <span>Calendar</span>
              </Link>
              <Link 
                href="/contact" 
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-contact"
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </Link>
              <Link 
                href="/login" 
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-login"
              >
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Link>
            </div>
          </div>
        </div>
      )}
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          {isDashboard && onMenuClick && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="md:hidden"
              data-testid="button-menu-toggle"
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <img 
            src={logoPath || defaultLogo} 
            alt={siteName}
            className="h-8 object-contain"
            data-testid="image-logo"
          />
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            item.path.startsWith('/#') ? (
              <a
                key={item.label}
                href={item.path}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.path}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </Link>
            )
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {!isDashboard && enrollmentUrl && (
            <Button
              variant="default"
              onClick={() => window.location.href = enrollmentUrl}
              style={primaryColor ? {
                backgroundColor: primaryColor,
                borderColor: primaryColor,
              } : undefined}
              data-testid={customNavigation ? "button-enroll-now" : "button-get-started"}
            >
              {customNavigation ? "Enroll Now" : "Get Started"}
            </Button>
          )}
          {isDashboard && (
            <Button
              variant="default"
              onClick={() => console.log('New site clicked')}
              data-testid="button-new-site"
            >
              New Site
            </Button>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden"
          data-testid="button-mobile-menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
