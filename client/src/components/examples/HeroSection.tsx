import HeroSection from '../HeroSection';
import heroImage from '@assets/generated_images/Akkedis_Digital_hero_image_9b3d48b8.png';

export default function HeroSectionExample() {
  return (
    <HeroSection
      title="Transform Your Digital Presence"
      subtitle="Beyond just marketing—transforming how education connects and inspires."
      ctaText="Get Started Today"
      backgroundImage={heroImage}
      onCtaClick={() => console.log('CTA clicked')}
    />
  );
}
