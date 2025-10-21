import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Site } from "@shared/schema";
import { Save, Palette } from "lucide-react";

interface ThemeSettingsEditorProps {
  siteId: string;
  site?: Site;
}

const themes = [
  {
    value: "modern",
    label: "Modern",
    description: "Full-width hero, card-based sections, vibrant colors and gradients",
  },
  {
    value: "classic",
    label: "Classic",
    description: "Traditional layout with sidebar navigation, professional look",
  },
  {
    value: "minimal",
    label: "Minimal",
    description: "Clean design with lots of white space, simple navigation",
  },
  {
    value: "bold",
    label: "Bold",
    description: "Large images, dramatic sections, eye-catching design",
  },
];

export default function ThemeSettingsEditor({ siteId, site }: ThemeSettingsEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [selectedTheme, setSelectedTheme] = useState("modern");

  useEffect(() => {
    if (site?.theme) {
      setSelectedTheme(site.theme);
    }
  }, [site]);

  const updateTheme = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", `/api/admin/${siteId}/theme`, {
        theme: selectedTheme,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sites"] });
      if (site?.subdomain) {
        queryClient.invalidateQueries({ queryKey: [`/api/sites/${site.subdomain}`] });
      }
      toast({
        title: "Theme Updated",
        description: `Your site theme has been changed to ${themes.find(t => t.value === selectedTheme)?.label}.`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update theme.",
        variant: "destructive",
      });
    },
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Palette className="h-5 w-5 text-primary" />
          <CardTitle>Site Theme</CardTitle>
        </div>
        <CardDescription>
          Choose a layout theme for your website. Each theme offers a unique design and user experience.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <RadioGroup
          value={selectedTheme}
          onValueChange={setSelectedTheme}
          className="space-y-4"
        >
          {themes.map((theme) => (
            <div
              key={theme.value}
              className="flex items-start space-x-3 p-4 rounded-md border hover-elevate active-elevate-2"
            >
              <RadioGroupItem
                value={theme.value}
                id={theme.value}
                data-testid={`radio-theme-${theme.value}`}
              />
              <div className="flex-1">
                <Label
                  htmlFor={theme.value}
                  className="font-semibold cursor-pointer"
                >
                  {theme.label}
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  {theme.description}
                </p>
              </div>
            </div>
          ))}
        </RadioGroup>

        <Button
          onClick={() => updateTheme.mutate()}
          disabled={updateTheme.isPending || selectedTheme === site?.theme}
          data-testid="button-save-theme"
        >
          <Save className="h-4 w-4 mr-2" />
          {updateTheme.isPending ? "Saving..." : "Save Theme"}
        </Button>
      </CardContent>
    </Card>
  );
}
