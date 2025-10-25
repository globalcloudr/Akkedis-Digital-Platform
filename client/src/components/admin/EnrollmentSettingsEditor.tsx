import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Site } from "@shared/schema";
import { Save } from "lucide-react";

interface EnrollmentSettingsEditorProps {
  siteId: string;
  site?: Site;
}

export default function EnrollmentSettingsEditor({ siteId, site }: EnrollmentSettingsEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [enrollmentUrl, setEnrollmentUrl] = useState("");

  useEffect(() => {
    if (site) {
      setEnrollmentUrl(site.enrollmentUrl || "");
    }
  }, [site]);

  const updateEnrollmentUrl = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", `/api/admin/${siteId}/enrollment-url`, {
        enrollmentUrl,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sites"] });
      queryClient.invalidateQueries({ queryKey: [`/api/sites/${siteId}`] });
      toast({
        title: "Enrollment URL Updated",
        description: "The Enroll Now button link has been saved.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update enrollment URL.",
        variant: "destructive",
      });
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Enrollment Settings</CardTitle>
        <CardDescription>
          Set where the "Enroll Now" button directs users when clicked
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="enrollment-url">Enrollment URL</Label>
          <Input
            id="enrollment-url"
            type="url"
            placeholder="https://yourschool.edu/apply"
            value={enrollmentUrl}
            onChange={(e) => setEnrollmentUrl(e.target.value)}
            data-testid="input-enrollment-url"
          />
          <p className="text-xs text-muted-foreground">
            Enter the URL where students can enroll or apply. This could be your registration system, application form, or enrollment portal. Leave blank to disable the button.
          </p>
        </div>

        <Button
          onClick={() => updateEnrollmentUrl.mutate()}
          disabled={updateEnrollmentUrl.isPending}
          data-testid="button-save-enrollment-url"
        >
          <Save className="h-4 w-4 mr-2" />
          {updateEnrollmentUrl.isPending ? "Saving..." : "Save Enrollment URL"}
        </Button>
      </CardContent>
    </Card>
  );
}
