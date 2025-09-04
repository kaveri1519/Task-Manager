import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const statusBadgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset",
  {
    variants: {
      status: {
        completed: "bg-success/10 text-success ring-success/20",
        "in-progress": "bg-status-in-progress/10 text-status-in-progress ring-status-in-progress/20",
        pending: "bg-status-pending/10 text-status-pending ring-status-pending/20",
        overdue: "bg-status-overdue/10 text-status-overdue ring-status-overdue/20",
      },
    },
    defaultVariants: {
      status: "pending",
    },
  }
);

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusBadgeVariants> {
  status: "completed" | "in-progress" | "pending" | "overdue";
}

export const StatusBadge = ({ className, status, ...props }: StatusBadgeProps) => {
  return (
    <span
      className={cn(statusBadgeVariants({ status }), className)}
      {...props}
    />
  );
};