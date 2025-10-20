import portfolioImage from "@assets/akkedis-digital-services-final_1760994353765.png";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

interface PortfolioSectionProps {
  primaryColor?: string;
}

export default function PortfolioSection({ primaryColor = "#ff6b00" }: PortfolioSectionProps) {
  return (
    <section className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ backgroundColor: primaryColor }}
      />
      <div 
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5 blur-3xl"
        style={{ backgroundColor: primaryColor }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold md:text-4xl mb-4">
            Empowering California Adult Education
          </h2>
          <div 
            className="w-24 h-1 rounded-full mx-auto mb-6"
            style={{ backgroundColor: primaryColor }}
          />
          <p className="text-lg text-muted-foreground">
            We specialize in creating engaging digital experiences for adult education programs across California. 
            From branding to web design, we help schools connect with their communities.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 items-center max-w-7xl mx-auto">
          {/* Portfolio Image */}
          <div className="relative">
            <div 
              className="absolute -inset-4 rounded-lg opacity-20 blur-2xl"
              style={{ backgroundColor: primaryColor }}
            />
            <div className="relative rounded-lg overflow-hidden shadow-2xl border border-border">
              <img 
                src={portfolioImage} 
                alt="Akkedis Digital portfolio showcase featuring work for Santa Clara Adult Education, San Mateo Adult Education, and other California institutions"
                className="w-full h-auto"
                data-testid="img-portfolio-showcase"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">
                Trusted by Leading Adult Education Institutions
              </h3>
              <p className="text-muted-foreground">
                Our team has partnered with schools across California to deliver comprehensive digital solutions 
                that engage students, inform communities, and showcase programs effectively.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Our Services Include:</h4>
              <ul className="space-y-3">
                {[
                  "Custom Website Design & Development",
                  "Brand Identity & Logo Design",
                  "Marketing Collateral & Print Materials",
                  "Student Recruitment Campaigns",
                  "Social Media Graphics & Templates",
                  "Infographics & Data Visualization",
                ].map((service, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div 
                      className="flex-shrink-0 rounded-full p-1 mt-0.5"
                      style={{ backgroundColor: `${primaryColor}20` }}
                    >
                      <Check 
                        className="h-4 w-4" 
                        style={{ color: primaryColor }}
                      />
                    </div>
                    <span className="text-sm">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg"
                style={{ 
                  backgroundColor: primaryColor,
                  borderColor: primaryColor,
                }}
                className="text-white hover:opacity-90"
                data-testid="button-view-portfolio"
              >
                View Full Portfolio
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                data-testid="button-contact-us"
              >
                Contact Us
              </Button>
            </div>

            <div className="pt-6 border-t">
              <p className="text-sm text-muted-foreground italic">
                "Akkedis Digital understands the unique needs of adult education programs. 
                Their creative solutions have helped us reach more students and showcase our impact."
              </p>
              <p className="text-sm font-semibold mt-2">
                — California Adult Education Administrator
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
