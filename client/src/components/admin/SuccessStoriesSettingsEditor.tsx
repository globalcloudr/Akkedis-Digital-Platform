import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Site } from "@shared/schema";
import { Save, ImagePlus } from "lucide-react";

interface SuccessStoriesSettingsEditorProps {
  siteId: string;
  site?: Site;
}

export default function SuccessStoriesSettingsEditor({ siteId, site }: SuccessStoriesSettingsEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (site) {
      setImageUrl(site.successStoriesBackgroundImage || "");
    }
  }, [site]);

  const updateBackground = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", `/api/admin/${siteId}/success-stories-background`, {
        imageUrl,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sites"] });
      toast({
        title: "Success Stories Background Updated",
        description: "Your background image has been saved.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update background image.",
        variant: "destructive",
      });
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Success Stories Background</CardTitle>
        <CardDescription>
          Add a background image for your Success Stories section to create a stunning visual effect
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="background-image">Background Image URL</Label>
          <Input
            id="background-image"
            type="url"
            placeholder="https://example.com/images/students-celebrating.jpg"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            data-testid="input-success-stories-background"
          />
          <p className="text-xs text-muted-foreground">
            Paste the URL of your background image. Use photos of students, graduation, or classroom scenes. Leave blank to use the default gradient background.
          </p>
        </div>

        {imageUrl && (
          <div className="space-y-2">
            <Label>Preview</Label>
            <div className="relative aspect-video w-full max-w-md rounded-md overflow-hidden border">
              <img 
                src={imageUrl} 
                alt="Background preview" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23f0f0f0' width='400' height='300'/%3E%3Ctext fill='%23999' font-family='sans-serif' font-size='18' x='50%25' y='50%25' text-anchor='middle'%3EInvalid Image URL%3C/text%3E%3C/svg%3E";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70 flex items-center justify-center">
                <p className="text-white font-semibold text-sm">
                  Student success stories will appear as cards over this image
                </p>
              </div>
            </div>
          </div>
        )}

        <Button
          onClick={() => updateBackground.mutate()}
          disabled={updateBackground.isPending}
          data-testid="button-save-success-stories-background"
        >
          <Save className="h-4 w-4 mr-2" />
          {updateBackground.isPending ? "Saving..." : "Save Background Image"}
        </Button>
      </CardContent>
    </Card>
  );
}
