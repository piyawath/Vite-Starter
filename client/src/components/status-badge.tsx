import { PaymentStatus } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: PaymentStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants = {
    [PaymentStatus.Pending]: {
      icon: Clock,
      label: "Pending",
      className: "bg-warning/10 text-warning border-warning/20 dark:bg-warning/20",
    },
    [PaymentStatus.Approved]: {
      icon: CheckCircle,
      label: "Approved",
      className: "bg-success/10 text-success border-success/20 dark:bg-success/20",
    },
    [PaymentStatus.Rejected]: {
      icon: XCircle,
      label: "Rejected",
      className: "bg-destructive/10 text-destructive border-destructive/20 dark:bg-destructive/20",
    },
  };

  const variant = variants[status];
  const Icon = variant.icon;

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 px-2.5 py-0.5 font-medium text-xs",
        variant.className,
        className
      )}
      data-testid={`badge-status-${status.toLowerCase()}`}
    >
      <Icon className="h-3 w-3" />
      {variant.label}
    </Badge>
  );
}
