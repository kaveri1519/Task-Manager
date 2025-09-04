import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { Calendar, Clock } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";

const deadlines = [
  {
    id: "1",
    title: "React Components Assignment",
    course: "React Masterclass",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2), // 2 days from now
    status: "in-progress" as const,
  },
  {
    id: "2",
    title: "Database Design Project",
    course: "Full Stack Development",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5), // 5 days from now
    status: "pending" as const,
  },
  {
    id: "3",
    title: "CSS Grid Layout Challenge",
    course: "CSS Mastery",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 1 week from now
    status: "pending" as const,
  },
  {
    id: "4",
    title: "JavaScript Quiz",
    course: "Web Development",
    dueDate: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12 hours ago (overdue)
    status: "overdue" as const,
  },
];

export const UpcomingDeadlines = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold">Upcoming Deadlines</CardTitle>
        <Button variant="ghost" size="sm">
          <Calendar className="w-4 h-4 mr-2" />
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {deadlines.map((deadline) => {
          const isOverdue = deadline.status === "overdue";
          const timeString = isOverdue 
            ? `Overdue by ${formatDistanceToNow(deadline.dueDate)}`
            : `Due ${formatDistanceToNow(deadline.dueDate, { addSuffix: true })}`;

          return (
            <div 
              key={deadline.id} 
              className={`p-3 rounded-lg border transition-colors hover:bg-card-hover ${
                isOverdue ? 'border-destructive/20 bg-destructive/5' : 'border-border'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-card-foreground truncate">
                    {deadline.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">{deadline.course}</p>
                </div>
                <StatusBadge status={deadline.status}>
                  {deadline.status.replace('-', ' ')}
                </StatusBadge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className={`flex items-center space-x-1 text-xs ${
                  isOverdue ? 'text-destructive' : 'text-muted-foreground'
                }`}>
                  <Clock className="w-3 h-3" />
                  <span>{timeString}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {format(deadline.dueDate, 'MMM d, h:mm a')}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};