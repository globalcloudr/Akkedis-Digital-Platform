import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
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
  onMenuClick?: () => void;
}

export default function SiteHeader({
  siteName = "Akkedis Digital",
  logoPath,
  isDashboard = false,
  customNavigation,
  primaryColor,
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

  const navItems = customNavigation || defaultNavItems;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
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
          {!isDashboard && (
            <Button
              variant="default"
              onClick={() => console.log('CTA clicked')}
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
