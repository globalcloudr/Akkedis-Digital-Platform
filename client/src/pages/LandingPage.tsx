import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import MissionValues from "@/components/MissionValues";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Akkedis_Digital_hero_image_9b3d48b8.png";
import marketingImage from "@assets/generated_images/Digital_marketing_work_scene_e6a4fc11.png";
import brandingImage from "@assets/generated_images/Branding_and_design_workspace_72f9aa43.png";
import webDevImage from "@assets/generated_images/Web_development_workspace_scene_f258c7dc.png";
import damImage from "@assets/generated_images/Digital_asset_management_interface_87fd4839.png";
import calendarImage from "@assets/generated_images/Educational_calendar_interface_display_1319eea9.png";
import promoImage from "@assets/generated_images/Promotional_products_display_showcase_70451849.png";
import contentMarketingImage from "@assets/generated_images/Content_marketing_materials_catalog_435c070c.png";
import student1 from "@assets/generated_images/Student_success_portrait_one_0d18365e.png";
import student2 from "@assets/generated_images/Student_success_portrait_two_2dcb9f38.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader siteName="Akkedis Digital" isDashboard={false} />

      <HeroSection
        title="Transform Your Digital Presence"
        subtitle="Beyond just marketing—transforming how education connects and inspires."
        ctaText="Ready to make a difference?"
        backgroundImage={heroImage}
        onCtaClick={() => console.log("CTA clicked")}
      />

      <MissionValues />

      <div id="services" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Explore Our Education Marketing Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              From custom websites with advanced features to comprehensive marketing strategies,
              we provide everything California Adult Education institutions need to succeed online and offline.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            <ServiceCard
              title="Custom Website Development"
              description="Professional websites built specifically for adult education institutions with modern design and functionality."
              image={webDevImage}
              onClick={() => console.log("Web Development clicked")}
            />
            <ServiceCard
              title="Calendar of Events System"
              description="Interactive event calendars to keep your community informed about classes, workshops, and special programs."
              image={calendarImage}
              onClick={() => console.log("Calendar clicked")}
            />
            <ServiceCard
              title="Digital Asset Management"
              description="Organize and manage your photos, videos, documents, and marketing materials in one central location."
              image={damImage}
              onClick={() => console.log("DAM clicked")}
            />
            <ServiceCard
              title="Digital Marketing Solutions"
              description="Proven education marketing strategies to boost enrollment and engage your community effectively."
              image={marketingImage}
              onClick={() => console.log("Digital Marketing clicked")}
            />
            <ServiceCard
              title="Branding & Graphic Design"
              description="Create a compelling visual identity that resonates with students and reflects your institution's values."
              image={brandingImage}
              onClick={() => console.log("Branding clicked")}
            />
            <ServiceCard
              title="Promotional Products"
              description="Custom branded merchandise, print materials, and promotional items to enhance your institution's visibility."
              image={promoImage}
              onClick={() => console.log("Promotional Products clicked")}
            />
            <ServiceCard
              title="Content Marketing Materials"
              description="Professional class catalogs, course schedules, school brochures, and flyers that showcase your programs and engage prospective students."
              image={contentMarketingImage}
              onClick={() => console.log("Content Marketing clicked")}
            />
          </div>
        </div>
      </div>

      <div id="about" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Client Testimonials
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from California Adult Education leaders about our partnership and results.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            <TestimonialCard
              quote="Akkedis Digital's strategies significantly boosted our enrollment numbers. Their team understands adult education schools."
              name="Christine Berdiansky"
              role="Program Administrator"
              organization="Santa Clara Adult Education"
              image={student1}
            />
            <TestimonialCard
              quote="The website redesign by Akkedis Digital improved our user engagement tremendously. Highly recommend their services!"
              name="Brigette Luna"
              role="Vice Principal"
              organization="Berkeley Adult School"
              image={student2}
            />
          </div>
        </div>
      </div>

      <div id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Let's Work Together
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to transform your institution's digital presence? Contact us today
              to discuss your goals and discover how we can help you succeed.
            </p>
          </div>
          <div className="max-w-2xl mx-auto text-center">
            <Button size="lg" data-testid="button-contact-us">
              Contact Us Today
            </Button>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
