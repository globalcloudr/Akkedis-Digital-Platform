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

interface FooterMenuItem {
  label: string;
  path: string;
}

interface FooterMenuEditorProps {
  siteId: string;
  site?: Site;
}

export default function FooterMenuEditor({ siteId, site }: FooterMenuEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const defaultItems: FooterMenuItem[] = [
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Terms and Conditions", path: "/terms" },
    { label: "Uniform Complaint Procedures", path: "/complaints" },
    { label: "WIOA Title I - Equal Opportunity Training Provider", path: "/wioa" },
  ];
  
  const [footerItems, setFooterItems] = useState<FooterMenuItem[]>(defaultItems);

  useEffect(() => {
    if (site?.footerMenu) {
      try {
        const parsed = JSON.parse(site.footerMenu);
        setFooterItems(parsed);
      } catch (error) {
        console.error("Error parsing footer menu:", error);
      }
    } else {
      setFooterItems(defaultItems);
    }
  }, [site]);

  const updateFooterMenu = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", `/api/admin/${siteId}/footer-menu`, {
        footerMenu: JSON.stringify(footerItems),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sites"] });
      toast({
        title: "Footer Menu Updated",
        description: "Your footer menu has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update footer menu.",
        variant: "destructive",
      });
    },
  });

  const addFooterItem = () => {
    setFooterItems([...footerItems, { label: "", path: "" }]);
  };

  const removeFooterItem = (index: number) => {
    setFooterItems(footerItems.filter((_, i) => i !== index));
  };

  const updateFooterItem = (index: number, field: keyof FooterMenuItem, value: string) => {
    const updated = [...footerItems];
    updated[index] = { ...updated[index], [field]: value };
    setFooterItems(updated);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Footer Menu</CardTitle>
        <CardDescription>
          Customize footer links (Privacy Policy, Terms, Complaint Procedures, etc.)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {footerItems.map((item, index) => (
            <div key={index} className="flex gap-3 items-start p-4 border rounded-lg" data-testid={`footer-item-${index}`}>
              <GripVertical className="h-5 w-5 text-muted-foreground mt-2 flex-shrink-0" />
              <div className="flex-1 space-y-3">
                <div className="space-y-2">
                  <Label htmlFor={`footer-label-${index}`}>Label</Label>
                  <Input
                    id={`footer-label-${index}`}
                    placeholder="e.g., Privacy Policy"
                    value={item.label}
                    onChange={(e) => updateFooterItem(index, "label", e.target.value)}
                    data-testid={`input-footer-label-${index}`}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`footer-path-${index}`}>Path</Label>
                  <Input
                    id={`footer-path-${index}`}
                    placeholder="e.g., /privacy"
                    value={item.path}
                    onChange={(e) => updateFooterItem(index, "path", e.target.value)}
                    data-testid={`input-footer-path-${index}`}
                  />
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeFooterItem(index)}
                data-testid={`button-remove-footer-${index}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={addFooterItem}
            data-testid="button-add-footer-item"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Footer Link
          </Button>
          <Button
            onClick={() => updateFooterMenu.mutate()}
            disabled={updateFooterMenu.isPending}
            data-testid="button-save-footer-menu"
          >
            <Save className="h-4 w-4 mr-2" />
            {updateFooterMenu.isPending ? "Saving..." : "Save Footer Menu"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
