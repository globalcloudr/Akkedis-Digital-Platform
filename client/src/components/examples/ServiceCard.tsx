import ServiceCard from '../ServiceCard';
import marketingImage from '@assets/generated_images/Digital_marketing_work_scene_e6a4fc11.png';
import brandingImage from '@assets/generated_images/Branding_and_design_workspace_72f9aa43.png';

export default function ServiceCardExample() {
  return (
    <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto p-8">
      <ServiceCard
        title="Digital Marketing Solutions"
        description="Enhance your educational reach with proven education marketing strategies."
        image={marketingImage}
        onClick={() => console.log('Digital Marketing clicked')}
      />
      <ServiceCard
        title="Branding & Design"
        description="Crafting visual stories that inspire learning and connection."
        image={brandingImage}
        onClick={() => console.log('Branding clicked')}
      />
    </div>
  );
}
