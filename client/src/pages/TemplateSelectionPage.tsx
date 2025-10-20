import SiteHeader from "@/components/SiteHeader";
import TemplateSelector from "@/components/TemplateSelector";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";
import campusImage from "@assets/generated_images/Education_campus_building_exterior_b218f45b.png";
import classroomImage from "@assets/generated_images/Adult_education_classroom_scene_d15712e7.png";
import heroImage from "@assets/generated_images/Akkedis_Digital_hero_image_9b3d48b8.png";

const templates = [
  {
    id: "modern-education",
    name: "Modern Education",
    description: "Clean, professional template for adult education schools",
    preview: campusImage,
  },
  {
    id: "community-focused",
    name: "Community Focused",
    description: "Warm, engaging design highlighting student success",
    preview: classroomImage,
  },
  {
    id: "professional",
    name: "Professional",
    description: "Sleek template for career and technical education",
    preview: heroImage,
  },
];

export default function TemplateSelectionPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>(
    "modern-education"
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader siteName="Akkedis Digital Platform" isDashboard={true} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Choose a Template</h1>
          <p className="text-muted-foreground">
            Select a professional template designed for California Adult
            Education institutions
          </p>
        </div>

        <TemplateSelector
          templates={templates}
          selectedTemplateId={selectedTemplate}
          onSelectTemplate={setSelectedTemplate}
        />

        <div className="mt-8 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => console.log("Go back")}
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button
            onClick={() =>
              console.log("Continue with template:", selectedTemplate)
            }
            disabled={!selectedTemplate}
            data-testid="button-continue"
          >
            Continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
