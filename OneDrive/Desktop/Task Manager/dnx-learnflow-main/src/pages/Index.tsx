import { DNXLayout } from "@/components/layout/DNXLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { UpcomingDeadlines } from "@/components/dashboard/UpcomingDeadlines";
import { CourseCard } from "@/components/courses/CourseCard";
import { AssignmentCard } from "@/components/assignments/AssignmentCard";
import { BookOpen, FileText, GraduationCap, TrendingUp } from "lucide-react";

// Mock data for demonstration
const mockCourses = [
  {
    id: "1",
    title: "React Masterclass",
    description: "Master React with hooks, context, and modern patterns. Build real-world applications from scratch.",
    instructor: "Sarah Johnson",
    duration: "12 weeks",
    students: 156,
    progress: 75,
    category: "Frontend",
  },
  {
    id: "2",
    title: "Full Stack Development",
    description: "Complete full-stack development course covering Node.js, Express, MongoDB, and React.",
    instructor: "Mike Chen",
    duration: "16 weeks",
    students: 89,
    progress: 45,
    category: "Full Stack",
  },
];

const mockAssignments = [
  {
    id: "1",
    title: "React Components Assignment",
    description: "Create reusable React components using modern patterns and best practices.",
    course: "React Masterclass",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
    status: "in-progress" as const,
    points: 100,
  },
  {
    id: "2",
    title: "Database Design Project",
    description: "Design and implement a complete database schema for an e-commerce application.",
    course: "Full Stack Development",
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
    status: "pending" as const,
    points: 150,
  },
];

const Index = () => {
  return (
    <DNXLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="relative space-y-2 p-8 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img 
              src="https://source.unsplash.com/1200x400/?education,learning,technology"
              alt="Learning background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10">
            <h1 className="text-3xl font-bold text-foreground">Welcome back, John!</h1>
            <p className="text-muted-foreground">Here's what's happening in your learning journey today.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Active Courses"
            value={6}
            change="+2 this month"
            trend="up"
            icon={BookOpen}
          />
          <StatsCard
            title="Assignments Due"
            value={4}
            change="2 overdue"
            trend="down"
            icon={FileText}
          />
          <StatsCard
            title="Completed Courses"
            value={12}
            change="+3 this quarter"
            trend="up"
            icon={GraduationCap}
          />
          <StatsCard
            title="Learning Streak"
            value="15 days"
            change="Personal best!"
            trend="up"
            icon={TrendingUp}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Courses & Assignments */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Courses */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Active Courses</h2>
                <a href="/courses" className="text-sm text-primary hover:underline">
                  View all courses
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>

            {/* Recent Assignments */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Recent Assignments</h2>
                <a href="/assignments" className="text-sm text-primary hover:underline">
                  View all assignments
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockAssignments.map((assignment) => (
                  <AssignmentCard key={assignment.id} assignment={assignment} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Activity & Deadlines */}
          <div className="space-y-6">
            <UpcomingDeadlines />
            <RecentActivity />
          </div>
        </div>
      </div>
    </DNXLayout>
  );
};

export default Index;
