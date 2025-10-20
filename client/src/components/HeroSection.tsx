import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink?: string;
  backgroundImage: string;
  primaryColor?: string;
  onCtaClick?: () => void;
}

export default function HeroSection({
  title,
  subtitle,
  ctaText,
  backgroundImage,
  primaryColor,
  onCtaClick,
}: HeroSectionProps) {
  return (
    <div className="relative h-[80vh] min-h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Decorative Brand Color Accent */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-2"
        style={{ backgroundColor: primaryColor || '#ff6b00' }}
      />
      
      {/* Decorative Circles */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: primaryColor || '#ff6b00' }} />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: primaryColor || '#ff6b00' }} />
      
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl drop-shadow-lg">
            {title}
          </h1>
          <p className="mb-8 text-xl text-white/95 md:text-2xl drop-shadow-md">
            {subtitle}
          </p>
          <Button
            size="lg"
            variant="default"
            onClick={onCtaClick}
            className="text-lg shadow-xl"
            style={primaryColor ? { 
              backgroundColor: primaryColor,
              borderColor: primaryColor,
            } : undefined}
            data-testid="button-hero-cta"
          >
            {ctaText}
          </Button>
        </div>
      </div>
    </div>
  );
}
