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
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 items-center">
          {logo && (
            <div className="md:col-span-1 flex justify-center md:justify-start">
              <img 
                src={logo} 
                alt={siteName}
                className="h-24 object-contain"
                data-testid="image-mission-logo"
              />
            </div>
          )}
          
          <div className={`${logo ? 'md:col-span-2' : 'md:col-span-3'}`}>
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
      </div>
    </section>
  );
}
