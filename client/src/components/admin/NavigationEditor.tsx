import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Site } from "@shared/schema";
import { Save, Plus, Trash2, GripVertical } from "lucide-react";

interface NavItem {
  label: string;
  path: string;
}

interface NavigationEditorProps {
  siteId: string;
  site?: Site;
}

export default function NavigationEditor({ siteId, site }: NavigationEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [navItems, setNavItems] = useState<NavItem[]>([]);

  useEffect(() => {
    if (site?.navigation) {
      try {
        const parsed = JSON.parse(site.navigation);
        setNavItems(parsed);
      } catch (error) {
        console.error("Error parsing navigation:", error);
      }
    }
  }, [site]);

  const updateNavigation = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", `/api/admin/${siteId}/navigation`, {
        navigation: JSON.stringify(navItems),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sites"] });
      toast({
        title: "Navigation Updated",
        description: "Your navigation menu has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update navigation.",
        variant: "destructive",
      });
    },
  });

  const addNavItem = () => {
    setNavItems([...navItems, { label: "", path: "" }]);
  };

  const removeNavItem = (index: number) => {
    setNavItems(navItems.filter((_, i) => i !== index));
  };

  const updateNavItem = (index: number, field: keyof NavItem, value: string) => {
    const updated = [...navItems];
    updated[index] = { ...updated[index], [field]: value };
    setNavItems(updated);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Navigation Menu</CardTitle>
        <CardDescription>
          Customize your site's navigation menu items
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {navItems.map((item, index) => (
            <div key={index} className="flex gap-3 items-start p-4 border rounded-lg" data-testid={`nav-item-${index}`}>
              <GripVertical className="h-5 w-5 text-muted-foreground mt-2 flex-shrink-0" />
              <div className="flex-1 space-y-3">
                <div className="space-y-2">
                  <Label htmlFor={`label-${index}`}>Label</Label>
                  <Input
                    id={`label-${index}`}
                    placeholder="e.g., Home"
                    value={item.label}
                    onChange={(e) => updateNavItem(index, "label", e.target.value)}
                    data-testid={`input-nav-label-${index}`}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`path-${index}`}>Path</Label>
                  <Input
                    id={`path-${index}`}
                    placeholder="e.g., /"
                    value={item.path}
                    onChange={(e) => updateNavItem(index, "path", e.target.value)}
                    data-testid={`input-nav-path-${index}`}
                  />
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeNavItem(index)}
                data-testid={`button-remove-nav-${index}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={addNavItem}
            data-testid="button-add-nav-item"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Menu Item
          </Button>
          <Button
            onClick={() => updateNavigation.mutate()}
            disabled={updateNavigation.isPending}
            data-testid="button-save-navigation"
          >
            <Save className="h-4 w-4 mr-2" />
            {updateNavigation.isPending ? "Saving..." : "Save Navigation"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
