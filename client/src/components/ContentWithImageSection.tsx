import { Check } from "lucide-react";
import type { ContentSection } from "@shared/schema";

interface ContentWithImageSectionProps {
  section: ContentSection;
  primaryColor?: string;
}

export default function ContentWithImageSection({ 
  section, 
  primaryColor 
}: ContentWithImageSectionProps) {
  const bulletPoints = section.content ? JSON.parse(section.content) : [];
  const isImageLeft = section.imagePosition === "left";

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className={`max-w-6xl mx-auto grid gap-8 md:grid-cols-2 items-center ${isImageLeft ? '' : 'md:grid-flow-dense'}`}>
          <div className={isImageLeft ? '' : 'md:col-start-2'}>
            {section.image && (
              <img 
                src={section.image} 
                alt={section.title}
                className="rounded-lg w-full h-auto object-cover"
                data-testid="image-content-section"
              />
            )}
          </div>

          <div className={isImageLeft ? '' : 'md:col-start-1 md:row-start-1'}>
            <h2 
              className="text-3xl font-bold mb-6"
              style={{ color: primaryColor || undefined }}
              data-testid="text-content-section-title"
            >
              {section.title}
            </h2>

            <ul className="space-y-4">
              {bulletPoints.map((point: string, index: number) => (
                <li 
                  key={index} 
                  className="flex gap-3"
                  data-testid={`text-bullet-point-${index}`}
                >
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ 
                      backgroundColor: primaryColor ? `${primaryColor}20` : undefined,
                    }}
                  >
                    <Check 
                      className="h-4 w-4"
                      style={{ color: primaryColor || 'currentColor' }}
                    />
                  </div>
                  <span className="text-muted-foreground leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
