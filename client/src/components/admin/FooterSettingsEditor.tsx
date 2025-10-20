import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Site } from "@shared/schema";
import { Save } from "lucide-react";

interface FooterSettingsEditorProps {
  siteId: string;
  site?: Site;
}

export default function FooterSettingsEditor({ siteId, site }: FooterSettingsEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [footerLegalText, setFooterLegalText] = useState("");

  useEffect(() => {
    if (site) {
      setEmail(site.email || "");
      setPhone(site.phone || "");
      setAddress(site.address || "");
      setFooterLegalText(site.footerLegalText || "");
    }
  }, [site]);

  const updateFooterSettings = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", `/api/admin/${siteId}/footer-settings`, {
        email,
        phone,
        address,
        footerLegalText,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sites"] });
      toast({
        title: "Footer Settings Updated",
        description: "Your footer contact information and legal text have been saved.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update footer settings.",
        variant: "destructive",
      });
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Footer Settings</CardTitle>
        <CardDescription>
          Manage contact information and legal/accessibility text displayed in the footer
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="footer-email">Email Address</Label>
            <Input
              id="footer-email"
              type="email"
              placeholder="info@example.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="input-footer-email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="footer-phone">Phone Number</Label>
            <Input
              id="footer-phone"
              type="tel"
              placeholder="(555) 123-4567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              data-testid="input-footer-phone"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="footer-address">Physical Address</Label>
          <Input
            id="footer-address"
            placeholder="1234 Main Street, City, State ZIP"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            data-testid="input-footer-address"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="footer-legal-text">
            Footer Legal & Accessibility Text
          </Label>
          <Textarea
            id="footer-legal-text"
            placeholder="Example: Santa Clara Unified School District and Santa Clara Adult Education are committed to providing information..."
            value={footerLegalText}
            onChange={(e) => setFooterLegalText(e.target.value)}
            rows={10}
            className="font-mono text-xs"
            data-testid="textarea-footer-legal"
          />
          <p className="text-xs text-muted-foreground">
            Include accessibility statement, accreditation details, equal opportunity statement, and TTY information
          </p>
        </div>

        <Button
          onClick={() => updateFooterSettings.mutate()}
          disabled={updateFooterSettings.isPending}
          data-testid="button-save-footer-settings"
        >
          <Save className="h-4 w-4 mr-2" />
          {updateFooterSettings.isPending ? "Saving..." : "Save Footer Settings"}
        </Button>
      </CardContent>
    </Card>
  );
}
