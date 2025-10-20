import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Site } from "@shared/schema";
import { Save } from "lucide-react";

interface MissionEditorProps {
  siteId: string;
  site?: Site;
}

export default function MissionEditor({ siteId, site }: MissionEditorProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [headline, setHeadline] = useState("");
  const [statement, setStatement] = useState("");

  useEffect(() => {
    if (site) {
      setHeadline(site.missionHeadline || "");
      setStatement(site.missionStatement || "");
    }
  }, [site]);

  const updateMission = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", `/api/admin/${siteId}/mission`, {
        headline,
        statement,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sites"] });
      toast({
        title: "Mission Updated",
        description: "Your mission statement has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update mission statement.",
        variant: "destructive",
      });
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mission Statement</CardTitle>
        <CardDescription>
          Edit your institution's mission headline and statement
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="headline">Mission Headline</Label>
          <Input
            id="headline"
            placeholder="e.g., Empowering Adults Through Education"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            data-testid="input-mission-headline"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="statement">Mission Statement</Label>
          <Textarea
            id="statement"
            placeholder="Enter your mission statement..."
            rows={6}
            value={statement}
            onChange={(e) => setStatement(e.target.value)}
            data-testid="textarea-mission-statement"
          />
        </div>

        <Button
          onClick={() => updateMission.mutate()}
          disabled={updateMission.isPending}
          data-testid="button-save-mission"
        >
          <Save className="h-4 w-4 mr-2" />
          {updateMission.isPending ? "Saving..." : "Save Mission"}
        </Button>
      </CardContent>
    </Card>
  );
}
