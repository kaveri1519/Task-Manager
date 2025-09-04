import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock, Users } from "lucide-react";

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    instructor: string;
    duration: string;
    students: number;
    progress: number;
    category: string;
    thumbnail?: string;
  };
}

export const CourseCard = ({ course }: CourseCardProps) => {
  return (
    <Card className="group hover:shadow-primary hover:card-hover transition-all duration-normal">
      <CardHeader className="p-0">
        <div className="h-48 bg-gradient-secondary rounded-t-lg overflow-hidden relative">
          <img 
            src={`https://source.unsplash.com/400x250/?${course.category.toLowerCase()},education,learning`}
            alt={course.title}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="hidden absolute inset-0 bg-gradient-secondary flex items-center justify-center">
            <BookOpen className="w-16 h-16 text-primary opacity-50" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Course Info */}
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                {course.title}
              </h3>
              <Badge variant="secondary">{course.category}</Badge>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {course.description}
            </p>
            <p className="text-sm text-muted-foreground">
              by {course.instructor}
            </p>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2" />
          </div>

          {/* Meta Info */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{course.students}</span>
              </div>
            </div>
          </div>

          {/* Action */}
          <Button className="w-full" variant="outline">
            Continue Course
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};