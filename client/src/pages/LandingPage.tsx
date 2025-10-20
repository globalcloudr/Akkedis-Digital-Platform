import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import MissionValues from "@/components/MissionValues";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import SiteFooter from "@/components/SiteFooter";
import heroImage from "@assets/generated_images/Akkedis_Digital_hero_image_9b3d48b8.png";
import marketingImage from "@assets/generated_images/Digital_marketing_work_scene_e6a4fc11.png";
import brandingImage from "@assets/generated_images/Branding_and_design_workspace_72f9aa43.png";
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

      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Explore Our Education Marketing Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our education marketing strategies are designed to enhance
              engagement at your school, driving meaningful interactions with
              your community through customized online and print solutions.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            <ServiceCard
              title="Digital and Education Marketing Solutions"
              description="Enhance your educational reach with proven education marketing strategies."
              image={marketingImage}
              onClick={() => console.log("Digital Marketing clicked")}
            />
            <ServiceCard
              title="Branding and Graphic Design Solutions"
              description="Crafting visual stories that inspire learning and connection."
              image={brandingImage}
              onClick={() => console.log("Branding clicked")}
            />
          </div>
        </div>
      </div>

      <div className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Success Stories
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Read how our education marketing solutions transformed learning
              communities.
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

      <SiteFooter />
    </div>
  );
}
