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
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>
      
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mb-8 text-xl text-white/90 md:text-2xl">
            {subtitle}
          </p>
          <Button
            size="lg"
            variant="default"
            onClick={onCtaClick}
            className="text-lg"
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
