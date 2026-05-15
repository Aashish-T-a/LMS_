import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutGrid, BookOpen, Library, Route as RouteIcon, Sparkles, Calendar, Award,
  Users, ClipboardCheck, Presentation,
  UserCog, Building2, GraduationCap, ShieldCheck, BadgeCheck, Plug, BarChart3,
  FileText, Eye,
  Bell, Settings, ScrollText, GraduationCap as Logo, ChevronDown,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

type Item = { title: string; url: string; icon: React.ComponentType<{ className?: string }> };

const groups: { label: string; items: Item[] }[] = [
  {
    label: "Learning",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutGrid },
      { title: "My Learning", url: "/my-learning", icon: BookOpen },
      { title: "Course Catalog", url: "/course-catalog", icon: Library },
      { title: "Learning Paths", url: "/learning-paths", icon: RouteIcon },
      { title: "AI Skill Path", url: "/ai-skill-path", icon: Sparkles },
      { title: "Calendar", url: "/calendar", icon: Calendar },
      { title: "Certificates", url: "/certificates", icon: Award },
    ],
  },
  {
    label: "Management",
    items: [
      { title: "My Team", url: "/my-team", icon: Users },
      { title: "Assignments", url: "/assignments", icon: ClipboardCheck },
      { title: "Sessions", url: "/sessions", icon: Presentation },
    ],
  },
  {
    label: "Administration",
    items: [
      { title: "Users", url: "/users", icon: UserCog },
      { title: "Departments", url: "/departments", icon: Building2 },
      { title: "Courses", url: "/courses", icon: GraduationCap },
      { title: "Compliance", url: "/compliance", icon: ShieldCheck },
      { title: "Certifications", url: "/certifications", icon: BadgeCheck },
      { title: "Integrations", url: "/integrations", icon: Plug },
      { title: "Workforce Planning", url: "/workforce-planning", icon: BarChart3 },
    ],
  },
  {
    label: "Analytics",
    items: [
      { title: "Reports", url: "/reports", icon: FileText },
      { title: "Executive View", url: "/executive-view", icon: Eye },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Notifications", url: "/notifications", icon: Bell },
      { title: "Settings", url: "/settings", icon: Settings },
      { title: "Audit Logs", url: "/audit-logs", icon: ScrollText },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const path = useRouterState({ select: (r) => r.location.pathname });

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shrink-0">
            <Logo className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold">LMS</span>
              <span className="text-xs text-muted-foreground">Learning Platform</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        {groups.map((g) => (
          <SidebarGroup key={g.label}>
            <SidebarGroupLabel className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              {g.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {g.items.map((item) => {
                  const active = path === item.url;
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild isActive={active} tooltip={item.title}>
                        <Link to={item.url} className="flex items-center gap-2.5">
                          <item.icon className="h-[18px] w-[18px] shrink-0" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-xs font-semibold shrink-0">
            SA
          </div>
          {!collapsed && (
            <>
              <div className="flex flex-1 flex-col leading-tight overflow-hidden">
                <span className="text-sm font-semibold truncate">System Administrator</span>
                <span className="text-xs text-muted-foreground truncate">Administrator</span>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
