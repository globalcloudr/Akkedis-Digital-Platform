import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface Template {
  id: string;
  name: string;
  description: string;
  preview: string;
}

interface TemplateSelectorProps {
  templates: Template[];
  selectedTemplateId?: string;
  onSelectTemplate: (templateId: string) => void;
}

export default function TemplateSelector({
  templates,
  selectedTemplateId,
  onSelectTemplate,
}: TemplateSelectorProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {templates.map((template) => {
        const isSelected = selectedTemplateId === template.id;

        return (
          <Card
            key={template.id}
            className={`overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all ${
              isSelected ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => onSelectTemplate(template.id)}
            data-testid={`card-template-${template.id}`}
          >
            <div className="aspect-video w-full overflow-hidden bg-muted">
              <img
                src={template.preview}
                alt={template.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold">{template.name}</h3>
                {isSelected && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {template.description}
              </p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
