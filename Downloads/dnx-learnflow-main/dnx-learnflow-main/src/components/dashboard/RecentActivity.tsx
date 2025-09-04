import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, FileText, PlayCircle, CheckCircle } from "lucide-react";
import { format } from "date-fns";

const activities = [
  {
    id: "1",
    type: "assignment",
    title: "JavaScript Fundamentals Quiz",
    course: "Web Development",
    status: "completed",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    icon: CheckCircle,
  },
  {
    id: "2",
    type: "video",
    title: "React Hooks Deep Dive",
    course: "React Masterclass",
    status: "watched",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    icon: PlayCircle,
  },
  {
    id: "3",
    type: "assignment",
    title: "Portfolio Project",
    course: "Full Stack Development",
    status: "submitted",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    icon: FileText,
  },
  {
    id: "4",
    type: "course",
    title: "Advanced CSS Grid",
    course: "CSS Mastery",
    status: "enrolled",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    icon: BookOpen,
  },
];

export const RecentActivity = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-card-hover transition-colors">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-card-foreground truncate">
                    {activity.title}
                  </h4>
                  <Badge variant="secondary" className="text-xs">
                    {activity.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{activity.course}</p>
                <p className="text-xs text-muted-foreground">
                  {format(activity.timestamp, 'MMM d, h:mm a')}
                </p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};