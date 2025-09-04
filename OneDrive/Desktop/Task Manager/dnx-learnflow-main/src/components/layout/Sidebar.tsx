import { cn } from "@/lib/utils";
import { 
  BookOpen, 
  Calendar, 
  FileText, 
  GraduationCap, 
  Home, 
  PlayCircle, 
  Settings, 
  Users 
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: Home, href: "/" },
  { name: "Courses", icon: BookOpen, href: "/courses" },
  { name: "Assignments", icon: FileText, href: "/assignments" },
  { name: "Calendar", icon: Calendar, href: "/calendar" },
  { name: "Videos", icon: PlayCircle, href: "/videos" },
  { name: "Students", icon: Users, href: "/students" },
  { name: "Grades", icon: GraduationCap, href: "/grades" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export const Sidebar = () => {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">D</span>
          </div>
          <span className="text-xl font-bold text-sidebar-foreground">DNX</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sidebar-foreground",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                "transition-colors duration-normal"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </a>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center space-x-3 p-3 rounded-lg bg-sidebar-accent">
          <img 
            src="https://source.unsplash.com/100x100/?teacher,instructor,professional"
            alt="John Doe"
            className="w-8 h-8 rounded-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="hidden w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-accent-foreground truncate">
              John Doe
            </p>
            <p className="text-xs text-muted-foreground truncate">
              Instructor
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};