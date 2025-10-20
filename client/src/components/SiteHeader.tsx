import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import logo from "@assets/akkedis 2_1760969721099.png";

interface SiteHeaderProps {
  siteName?: string;
  isDashboard?: boolean;
  onMenuClick?: () => void;
}

export default function SiteHeader({
  siteName = "Akkedis Digital",
  isDashboard = false,
  onMenuClick,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = isDashboard
    ? [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Sites", path: "/dashboard" },
        { label: "Templates", path: "/templates" },
        { label: "Settings", path: "/dashboard" }
      ]
    : [
        { label: "Home", path: "/" },
        { label: "Services", path: "/#services" },
        { label: "Pricing", path: "/pricing" },
        { label: "About", path: "/#about" },
        { label: "Contact", path: "/#contact" }
      ];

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
            src={logo} 
            alt={siteName}
            className="h-8"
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
              onClick={() => console.log('Get started clicked')}
              data-testid="button-get-started"
            >
              Get Started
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
