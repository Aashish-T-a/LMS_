import { useRouterState } from "@tanstack/react-router";
import { Bell, HelpCircle, Search } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const titleMap: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/my-learning": "My Learning",
  "/course-catalog": "Course Catalog",
  "/learning-paths": "Learning Paths",
  "/ai-skill-path": "AI Skill Path",
  "/calendar": "Calendar",
  "/certificates": "Certificates",
  "/my-team": "My Team",
  "/assignments": "Assignments",
  "/sessions": "Sessions",
  "/users": "Users",
  "/departments": "Departments",
  "/courses": "Courses",
  "/compliance": "Compliance",
  "/certifications": "Certifications",
  "/integrations": "Integrations",
  "/workforce-planning": "Workforce Planning",
  "/reports": "Reports",
  "/executive-view": "Executive View",
  "/notifications": "Notifications",
  "/settings": "Settings",
  "/audit-logs": "Audit Logs",
};

const notifications = [
  { title: "New course assigned", body: "Compliance Training 2024 has been assigned to you", time: "2 hours ago" },
  { title: "Due date reminder", body: "Security Awareness Training is due in 3 days", time: "5 hours ago" },
  { title: "Certificate earned", body: "You earned a certificate for Leadership Fundamentals", time: "1 day ago" },
];

export function AppHeader() {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const title = titleMap[path] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-card px-3 md:px-4">
      <SidebarTrigger className="h-8 w-8" />
      <h1 className="text-base font-medium">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search courses, paths..."
            className="h-9 w-72 rounded-full bg-muted/60 border-transparent pl-9 text-sm focus-visible:ring-1"
          />
        </div>
        <button
          aria-label="Help"
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
        >
          <HelpCircle className="h-5 w-5" />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-destructive-foreground">
                3
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <span className="text-sm font-semibold">Notifications</span>
              <button className="text-xs font-medium text-primary">View all</button>
            </div>
            <ul className="divide-y">
              {notifications.map((n) => (
                <li key={n.title} className="px-4 py-3">
                  <div className="text-sm font-semibold">{n.title}</div>
                  <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
                  <div className="mt-1 text-xs text-muted-foreground">{n.time}</div>
                </li>
              ))}
            </ul>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
