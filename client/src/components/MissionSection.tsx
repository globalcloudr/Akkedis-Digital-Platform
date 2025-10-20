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
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div 
        className="absolute top-0 left-0 w-1 h-32"
        style={{ backgroundColor: primaryColor || '#ff6b00' }}
      />
      <div 
        className="absolute top-20 right-0 w-24 h-1"
        style={{ backgroundColor: primaryColor || '#ff6b00', opacity: 0.3 }}
      />
      <div 
        className="absolute bottom-10 left-1/4 w-16 h-16 rounded-full opacity-5"
        style={{ backgroundColor: primaryColor || '#ff6b00' }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 items-center">
          {logo && (
            <div className="md:col-span-1 flex justify-center md:justify-start">
              <div className="relative">
                <div 
                  className="absolute -inset-4 rounded-2xl opacity-10 blur-xl"
                  style={{ backgroundColor: primaryColor || '#ff6b00' }}
                />
                <img 
                  src={logo} 
                  alt={siteName}
                  className="h-24 object-contain relative z-10"
                  data-testid="image-mission-logo"
                />
              </div>
            </div>
          )}
          
          <div className={`${logo ? 'md:col-span-2' : 'md:col-span-3'}`}>
            <div className="relative">
              <div 
                className="absolute -left-4 top-0 w-1 h-full rounded-full"
                style={{ backgroundColor: primaryColor || '#ff6b00' }}
              />
              <h2 
                className="text-3xl font-bold mb-6 pl-4"
                style={{ color: primaryColor || undefined }}
                data-testid="text-mission-headline"
              >
                {headline}
              </h2>
              
              <p 
                className="text-lg text-muted-foreground leading-relaxed pl-4"
                data-testid="text-mission-statement"
              >
                {statement}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
