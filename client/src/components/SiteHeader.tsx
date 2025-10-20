import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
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
    ? ["Dashboard", "Sites", "Templates", "Settings"]
    : ["Home", "Services", "Case Studies", "About", "Contact"];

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
            <button
              key={item}
              onClick={() => console.log(`Navigate to ${item}`)}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid={`link-nav-${item.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {item}
            </button>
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
