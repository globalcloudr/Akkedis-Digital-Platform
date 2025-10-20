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
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Programs</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the programs and services designed to help you achieve your goals.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {programs.map((program) => {
            const IconComponent = program.icon && iconMap[program.icon] 
              ? iconMap[program.icon] 
              : GraduationCap;

            return (
              <Card 
                key={program.id}
                className="hover-elevate cursor-pointer"
                onClick={() => program.link && console.log(`Navigate to ${program.link}`)}
                data-testid={`card-program-${program.id}`}
              >
                <CardHeader>
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ 
                      backgroundColor: primaryColor ? `${primaryColor}20` : undefined,
                    }}
                  >
                    <IconComponent 
                      className="h-6 w-6"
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
