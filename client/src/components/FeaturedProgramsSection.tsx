import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  GraduationCap, 
  Briefcase, 
  BookOpen, 
  Users, 
  Award,
  Globe,
  TrendingUp,
  Heart,
  Code,
  FileText
} from "lucide-react";
import type { FeaturedProgram } from "@shared/schema";

const iconMap: Record<string, any> = {
  GraduationCap,
  Briefcase,
  BookOpen,
  Users,
  Award,
  Globe,
  TrendingUp,
  Heart,
  Code,
  FileText,
};

interface FeaturedProgramsSectionProps {
  programs: FeaturedProgram[];
  primaryColor?: string;
}

export default function FeaturedProgramsSection({ 
  programs, 
  primaryColor 
}: FeaturedProgramsSectionProps) {
  if (!programs || programs.length === 0) return null;

  return (
    <section className="py-20 relative overflow-hidden" style={{ 
      background: primaryColor ? `linear-gradient(135deg, ${primaryColor}08 0%, ${primaryColor}03 100%)` : 'bg-muted/20' 
    }}>
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full blur-2xl"
          style={{ backgroundColor: primaryColor || '#ff6b00' }} />
        <div className="absolute top-40 right-20 w-48 h-48 rounded-full blur-3xl"
          style={{ backgroundColor: primaryColor || '#ff6b00' }} />
        <div className="absolute bottom-20 left-1/3 w-40 h-40 rounded-full blur-2xl"
          style={{ backgroundColor: primaryColor || '#ff6b00' }} />
      </div>

      {/* Decorative Top Border */}
      <div 
        className="absolute top-0 left-0 right-0 h-1"
        style={{ 
          background: primaryColor 
            ? `linear-gradient(90deg, transparent 0%, ${primaryColor} 50%, transparent 100%)` 
            : undefined 
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <h2 className="text-3xl font-bold mb-2 relative">
              Our Programs
              <div 
                className="absolute -bottom-2 left-0 right-0 h-1 rounded-full"
                style={{ backgroundColor: primaryColor || '#ff6b00', opacity: 0.3 }}
              />
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the programs and services designed to help you achieve your goals.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {programs.map((program, index) => {
            const IconComponent = program.icon && iconMap[program.icon] 
              ? iconMap[program.icon] 
              : GraduationCap;

            return (
              <Card 
                key={program.id}
                className="hover-elevate cursor-pointer relative overflow-hidden group border-2"
                onClick={() => program.link && console.log(`Navigate to ${program.link}`)}
                data-testid={`card-program-${program.id}`}
                style={{
                  borderColor: index === 0 ? `${primaryColor}40` : undefined,
                }}
              >
                {/* Decorative corner accent */}
                <div 
                  className="absolute top-0 right-0 w-20 h-20 opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{ 
                    background: primaryColor 
                      ? `linear-gradient(135deg, transparent 50%, ${primaryColor} 50%)` 
                      : undefined 
                  }}
                />
                
                <CardHeader>
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 relative"
                    style={{ 
                      backgroundColor: primaryColor ? `${primaryColor}15` : undefined,
                    }}
                  >
                    <IconComponent 
                      className="h-7 w-7"
                      style={{ color: primaryColor || 'currentColor' }}
                    />
                  </div>
                  <CardTitle className="text-xl" data-testid={`text-program-title-${program.id}`}>
                    {program.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground" data-testid={`text-program-description-${program.id}`}>
                    {program.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
