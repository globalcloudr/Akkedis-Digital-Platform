import { Card } from "@/components/ui/card";
import { Heart, Users, Target } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
}

const values: Value[] = [
  {
    icon: Heart,
    title: "Trusted Engagement",
    description:
      "We commit to integrity with authentic marketing strategies that align with client values, build trust, strengthen community ties, and enhance educational experiences.",
  },
  {
    icon: Users,
    title: "Collaborative Approach",
    description:
      "We work closely with our clients to understand their unique needs and challenges, ensuring that our education marketing strategies are aligned with their objectives.",
  },
  {
    icon: Target,
    title: "Quality Commitment",
    description:
      "We strive for excellence in every project, dedicating our team to deliver high-quality results that significantly impact our clients' success and drive their strategic objectives forward.",
  },
];

export default function MissionValues() {
  return (
    <div className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Our Mission and Values
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We pride ourselves on delivering exceptional results for our clients
            and we always strive to exceed their expectations.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card
                key={index}
                className="p-8 text-center"
                data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="mb-4 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="mb-3 text-xl font-semibold">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
