import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface PricingTier {
  name: string;
  description: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Starter Package",
    description: "Perfect for schools just getting started with digital marketing",
    price: "Contact for Pricing",
    features: [
      "Custom Website Development",
      "Responsive Design (Mobile & Desktop)",
      "Basic SEO Optimization",
      "Contact Forms & Newsletter Signup",
      "Social Media Integration",
      "Up to 10 Pages",
      "1 Year Free Hosting",
      "Basic Support & Maintenance"
    ]
  },
  {
    name: "Professional Package",
    description: "Comprehensive solution for growing adult education programs",
    price: "Contact for Pricing",
    recommended: true,
    features: [
      "Everything in Starter Package",
      "Calendar of Events System",
      "Student Success Story Showcase",
      "Registration System Integration",
      "Advanced SEO & Analytics",
      "Up to 25 Pages",
      "Digital Marketing Consultation",
      "Priority Support & Maintenance",
      "Quarterly Content Updates"
    ]
  },
  {
    name: "Enterprise Package",
    description: "Complete digital marketing solution for large institutions",
    price: "Contact for Pricing",
    features: [
      "Everything in Professional Package",
      "Digital Asset Management System",
      "Multi-User Content Management",
      "Custom Feature Development",
      "Advanced Analytics Dashboard",
      "Unlimited Pages",
      "Full Branding & Graphic Design",
      "Promotional Product Design",
      "Monthly Strategy Meetings",
      "Dedicated Account Manager",
      "24/7 Priority Support"
    ]
  }
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader siteName="Akkedis Digital" isDashboard={false} />
      
      <div className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Flexible Package Pricing
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose the package that fits your institution's needs. All packages are
              customizable to ensure you get exactly what you need to succeed.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <Card
                key={index}
                className={`flex flex-col ${
                  tier.recommended
                    ? "border-primary border-2 shadow-lg"
                    : ""
                }`}
                data-testid={`card-pricing-${tier.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {tier.recommended && (
                  <div className="bg-primary text-primary-foreground text-center py-2 rounded-t-md font-semibold text-sm">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <h3 className="text-2xl font-bold" data-testid={`text-package-name-${index}`}>
                    {tier.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {tier.description}
                  </p>
                  <div className="mt-4">
                    <p className="text-3xl font-bold" data-testid={`text-price-${index}`}>
                      {tier.price}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-3"
                        data-testid={`text-feature-${index}-${featureIndex}`}
                      >
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    variant={tier.recommended ? "default" : "outline"}
                    data-testid={`button-contact-${tier.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    Contact Us
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="max-w-3xl mx-auto p-8">
              <h3 className="text-2xl font-bold mb-4">
                Need a Custom Solution?
              </h3>
              <p className="text-muted-foreground mb-6">
                Every institution is unique. We can create a custom package tailored
                to your specific needs, combining any of our services to match your
                goals and budget.
              </p>
              <Button size="lg" data-testid="button-custom-quote">
                Request a Custom Quote
              </Button>
            </Card>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
