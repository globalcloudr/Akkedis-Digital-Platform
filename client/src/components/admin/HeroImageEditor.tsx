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

interface HeroImageEditorProps {
  siteId: string;
  site?: Site;
}

export default function HeroImageEditor({ siteId, site }: HeroImageEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (site) {
      setImageUrl(site.heroImage || "");
    }
  }, [site]);

  const updateHeroImage = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", `/api/admin/${siteId}/hero-image`, {
        imageUrl,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sites"] });
      queryClient.invalidateQueries({ queryKey: [`/api/sites/${siteId}`] });
      toast({
        title: "Hero Image Updated",
        description: "Your homepage hero image has been saved.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update hero image.",
        variant: "destructive",
      });
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hero Image</CardTitle>
        <CardDescription>
          Set the background image for your homepage hero section - the first thing visitors see
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="hero-image">Hero Image URL</Label>
          <Input
            id="hero-image"
            type="url"
            placeholder="https://example.com/images/campus-hero.jpg"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            data-testid="input-hero-image"
          />
          <p className="text-xs text-muted-foreground">
            Paste the URL of your hero image. Use high-quality photos of your campus, students, or facilities. Recommended size: 1920x1080px or larger.
          </p>
        </div>

        {imageUrl && (
          <div className="space-y-2">
            <Label>Preview</Label>
            <div className="relative aspect-video w-full max-w-2xl rounded-md overflow-hidden border">
              <img 
                src={imageUrl} 
                alt="Hero image preview" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23f0f0f0' width='400' height='300'/%3E%3Ctext fill='%23999' font-family='sans-serif' font-size='18' x='50%25' y='50%25' text-anchor='middle'%3EInvalid Image URL%3C/text%3E%3C/svg%3E";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h2 className="text-3xl font-bold mb-2">{site?.name || "Your School Name"}</h2>
                  <p className="text-lg opacity-90">{site?.tagline || "Empowering adults through education"}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <Button
          onClick={() => updateHeroImage.mutate()}
          disabled={updateHeroImage.isPending}
          data-testid="button-save-hero-image"
        >
          <Save className="h-4 w-4 mr-2" />
          {updateHeroImage.isPending ? "Saving..." : "Save Hero Image"}
        </Button>
      </CardContent>
    </Card>
  );
}
