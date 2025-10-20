import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Edit, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ClientSiteCardProps {
  siteName: string;
  url: string;
  status: "published" | "draft" | "inactive";
  lastEdited: string;
  thumbnail?: string;
  onEdit?: () => void;
  onPreview?: () => void;
  onDelete?: () => void;
}

export default function ClientSiteCard({
  siteName,
  url,
  status,
  lastEdited,
  thumbnail,
  onEdit,
  onPreview,
  onDelete,
}: ClientSiteCardProps) {
  const statusColors = {
    published: "bg-green-500/10 text-green-700 dark:text-green-400",
    draft: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    inactive: "bg-gray-500/10 text-gray-700 dark:text-gray-400",
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all" data-testid={`card-site-${siteName.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-video w-full overflow-hidden bg-muted">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={`${siteName} preview`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            No preview available
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1" data-testid={`text-site-name-${siteName.toLowerCase().replace(/\s+/g, '-')}`}>
              {siteName}
            </h3>
            <p className="text-sm text-muted-foreground">{url}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" data-testid="button-site-menu">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onEdit} data-testid="button-edit-site">
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onPreview} data-testid="button-preview-site">
                <ExternalLink className="mr-2 h-4 w-4" />
                Preview
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={onDelete}
                className="text-destructive"
                data-testid="button-delete-site"
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center justify-between">
          <Badge className={statusColors[status]} data-testid={`badge-status-${status}`}>
            {status}
          </Badge>
          <span className="text-xs text-muted-foreground">
            Last edited {lastEdited}
          </span>
        </div>
      </div>
    </Card>
  );
}
