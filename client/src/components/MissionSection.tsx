interface MissionSectionProps {
  logo?: string;
  siteName: string;
  headline: string;
  statement: string;
  primaryColor?: string;
}

export default function MissionSection({
  logo,
  siteName,
  headline,
  statement,
  primaryColor,
}: MissionSectionProps) {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {logo && (
            <div className="mb-8 flex justify-center">
              <img 
                src={logo} 
                alt={siteName}
                className="h-16 object-contain"
                data-testid="image-mission-logo"
              />
            </div>
          )}
          
          <h2 
            className="text-3xl font-bold mb-6"
            style={{ color: primaryColor || undefined }}
            data-testid="text-mission-headline"
          >
            {headline}
          </h2>
          
          <p 
            className="text-lg text-muted-foreground leading-relaxed"
            data-testid="text-mission-statement"
          >
            {statement}
          </p>
        </div>
      </div>
    </section>
  );
}
