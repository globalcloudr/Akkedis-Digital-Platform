import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";

export default function SiteFooter() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail("");
  };

  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold">About</h3>
            <p className="text-sm text-muted-foreground">
              Empowering California Adult Education institutions through digital
              marketing and web development.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {["Services", "Case Studies", "About Us", "Contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => console.log(`Navigate to ${item}`)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${item.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                "Website Development",
                "Digital Marketing",
                "Social Media",
                "Content Marketing",
                "Branding & Design",
                "Promotional Products",
              ].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => console.log(`Navigate to ${item}`)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-service-${item.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Newsletter</h3>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-newsletter-email"
              />
              <Button type="submit" className="w-full" data-testid="button-newsletter-submit">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Akkedis Digital. All rights reserved.</p>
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
