import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { Calendar, FileText, Clock, AlertCircle } from "lucide-react";
import { format } from "date-fns";

interface AssignmentCardProps {
  assignment: {
    id: string;
    title: string;
    description: string;
    course: string;
    dueDate: Date;
    status: "completed" | "in-progress" | "pending" | "overdue";
    points: number;
    submissionCount?: number;
    totalSubmissions?: number;
  };
}

export const AssignmentCard = ({ assignment }: AssignmentCardProps) => {
  const isOverdue = assignment.status === "overdue";
  const daysUntilDue = Math.ceil((assignment.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <Card className={`group hover:shadow-primary transition-all duration-normal ${isOverdue ? 'ring-1 ring-destructive/20' : ''}`}>
      <CardHeader className="pb-3">
        <div className="h-32 bg-gradient-secondary rounded-t-lg overflow-hidden relative mb-4">
          <img 
            src={`https://source.unsplash.com/400x200/?${assignment.course.toLowerCase()},assignment,study`}
            alt={assignment.title}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="hidden absolute inset-0 bg-gradient-secondary flex items-center justify-center">
            <FileText className="w-8 h-8 text-primary opacity-50" />
          </div>
        </div>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
              {assignment.title}
            </h3>
            <p className="text-sm text-muted-foreground">{assignment.course}</p>
          </div>
          <StatusBadge status={assignment.status}>
            {assignment.status.replace('-', ' ')}
          </StatusBadge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {assignment.description}
        </p>

        {/* Assignment Meta */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Due {format(assignment.dueDate, 'MMM d, yyyy')}</span>
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <FileText className="w-4 h-4" />
            <span>{assignment.points} points</span>
          </div>
        </div>

        {/* Time Warning */}
        {(daysUntilDue <= 3 && assignment.status !== "completed") && (
          <div className={`flex items-center space-x-2 text-sm p-2 rounded-lg ${
            isOverdue ? 'bg-destructive/10 text-destructive' : 'bg-warning/10 text-warning'
          }`}>
            {isOverdue ? <AlertCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
            <span className="font-medium">
              {isOverdue 
                ? `Overdue by ${Math.abs(daysUntilDue)} day${Math.abs(daysUntilDue) !== 1 ? 's' : ''}`
                : `Due in ${daysUntilDue} day${daysUntilDue !== 1 ? 's' : ''}`
              }
            </span>
          </div>
        )}

        {/* Submission Info (for instructors) */}
        {assignment.submissionCount !== undefined && assignment.totalSubmissions !== undefined && (
          <div className="text-sm text-muted-foreground">
            {assignment.submissionCount} of {assignment.totalSubmissions} students submitted
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-3">
          <Button 
            className="flex-1" 
            variant={assignment.status === "completed" ? "outline" : "default"}
          >
            {assignment.status === "completed" ? "View Submission" : "Start Assignment"}
          </Button>
          <Button variant="outline" size="sm">
            Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};