import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Briefcase, UserCheck, BarChart3, Zap, AlertTriangle,
  TrendingUp, BookOpen, Target, Award,
} from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { SectionCard, SectionHeader } from "@/components/section-card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — LMS" }] }),
  component: Dashboard,
});

const priorityRoles = [
  { name: "Security Engineer", openings: 4, readiness: 38, candidates: 5, due: "Q1 2025" },
  { name: "AI/ML Engineer", openings: 5, readiness: 45, candidates: 8, due: "Q2 2025" },
  { name: "Staff Software Engineer", openings: 3, readiness: 60, candidates: 7, due: "Q2 2025" },
  { name: "Cloud Architect", openings: 3, readiness: 72, candidates: 12, due: "Q3 2025" },
];

const skillGaps = [
  { name: "TensorFlow", roles: "AI/ML Engineer" },
  { name: "Security", roles: "Cloud Architect, Security Engineer" },
  { name: "Leadership", roles: "Staff Software Engineer" },
];

const departments = [
  { name: "Engineering", count: 320, completion: 82, top: "Cloud Architecture", avg: "14.5h" },
  { name: "Sales", count: 185, completion: 75, top: "Negotiation", avg: "8.2h" },
  { name: "Product", count: 95, completion: 88, top: "Agile", avg: "12.8h" },
  { name: "Data Science", count: 120, completion: 85, top: "Machine Learning", avg: "16.3h" },
  { name: "DevOps", count: 78, completion: 79, top: "Kubernetes", avg: "11.4h" },
  { name: "HR", count: 45, completion: 92, top: "Leadership", avg: "9.6h" },
];

const trending = [
  { rank: 1, name: "AWS Cloud Practitioner", cat: "Cloud", enrolled: 245, completed: 72 },
  { rank: 2, name: "Leadership Fundamentals", cat: "Soft Skills", enrolled: 198, completed: 85 },
  { rank: 3, name: "Machine Learning Basics", cat: "Data Science", enrolled: 167, completed: 68 },
  { rank: 4, name: "Agile Project Management", cat: "Management", enrolled: 156, completed: 91 },
];

function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="rounded-xl border border-border bg-gradient-to-r from-violet-100/70 via-indigo-50 to-violet-50 p-6 md:p-7">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Welcome back, System</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Here&apos;s an overview of workforce planning and organization-wide learning progress.
        </p>
      </div>

      {/* Workforce Planning */}
      <section>
        <SectionHeader
          title="Workforce Planning"
          subtitle="Future roles, skill gaps, and talent readiness"
          action={
            <Button variant="outline" size="sm" className="rounded-full" asChild>
              <Link to="/workforce-planning">View Full Planning <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Future Openings" value="42" hint="Across 12 roles" icon={Briefcase} tone="blue" />
          <StatCard label="Ready Candidates" value="9" hint="Of 23 total identified" icon={UserCheck} tone="green" />
          <StatCard label="Org Readiness" value="61%" icon={BarChart3} tone="violet" progress={61} />
          <StatCard label="Critical Gaps" value="3" hint="Skills needing development" icon={Zap} tone="orange" />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <SectionCard
            title="Priority Roles"
            subtitle="High priority positions requiring attention"
            action={
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                <AlertTriangle className="h-3 w-3" /> 4 High Priority
              </span>
            }
          >
            <ul className="divide-y">
              {priorityRoles.map((r) => (
                <li key={r.name} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-semibold">{r.name}</div>
                      <div className="text-xs text-muted-foreground">{r.openings} openings</div>
                    </div>
                    <span className="text-sm font-semibold">{r.readiness}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${r.readiness}%` }} />
                  </div>
                  <div className="mt-1.5 text-xs text-muted-foreground">
                    {r.candidates} internal candidates · Due {r.due}
                  </div>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Critical Skill Gaps" subtitle="Skills missing for high priority roles">
            <ul className="space-y-3">
              {skillGaps.map((s) => (
                <li key={s.name} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                    <Zap className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold">{s.name}</div>
                    <div className="text-xs text-muted-foreground">Required for: {s.roles}</div>
                  </div>
                  <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-medium text-rose-700">
                    Critical Gap
                  </span>
                  <Button variant="outline" size="sm" className="rounded-full">Train</Button>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t pt-4">
              <div className="rounded-lg bg-emerald-50 p-3 text-center">
                <div className="text-xl font-bold text-emerald-600">3</div>
                <div className="text-xs text-muted-foreground">Roles Covered</div>
              </div>
              <div className="rounded-lg bg-amber-50 p-3 text-center">
                <div className="text-xl font-bold text-amber-600">11</div>
                <div className="text-xs text-muted-foreground">Partial Coverage</div>
              </div>
              <div className="rounded-lg bg-rose-50 p-3 text-center">
                <div className="text-xl font-bold text-rose-600">9</div>
                <div className="text-xs text-muted-foreground">Need Training</div>
              </div>
            </div>
          </SectionCard>
        </div>
      </section>

      {/* Organization Learning */}
      <section>
        <SectionHeader
          title="Organization Learning"
          subtitle="Company-wide training progress and metrics"
          action={
            <Button variant="outline" size="sm" className="rounded-full" asChild>
              <Link to="/reports">View Reports <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Active Learners" value="892" hint="Of 1,250 employees this month" icon={UserCheck} tone="violet" />
          <StatCard label="Courses Completed" value="4,567" hint="78% avg completion rate" icon={BookOpen} tone="green" />
          <StatCard label="Total Learning Hours" value="12,450h" hint="1,234 courses in progress" icon={TrendingUp} tone="blue" />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <SectionCard title="Department Performance" subtitle="Learning metrics by department">
            <ul className="divide-y">
              {departments.map((d) => (
                <li key={d.name} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-semibold">{d.name}</div>
                      <div className="text-xs text-muted-foreground">{d.count} employees</div>
                    </div>
                    <span className="text-sm font-semibold">{d.completion}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${d.completion}%` }} />
                  </div>
                  <div className="mt-1.5 text-xs text-muted-foreground">
                    Avg {d.avg}/employee · Top: {d.top}
                  </div>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Trending Courses" subtitle="Most popular across the organization">
            <ul className="space-y-3">
              {trending.map((t) => (
                <li key={t.rank} className="flex items-center gap-3 rounded-lg border p-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-sm font-bold text-violet-700">
                    {t.rank}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.cat}</div>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    <div>{t.enrolled} enrolled</div>
                    <div>{t.completed}% completed</div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t pt-4">
              <div>
                <div className="text-2xl font-bold">10.5h</div>
                <div className="text-xs text-muted-foreground">Avg per employee</div>
              </div>
              <div>
                <div className="text-2xl font-bold">Tuesday</div>
                <div className="text-xs text-muted-foreground">Most active day</div>
              </div>
            </div>
          </SectionCard>
        </div>
      </section>

      {/* Quick Actions */}
      <SectionCard title="Quick Actions" subtitle="Common tasks and shortcuts">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Browse Courses", icon: BookOpen, to: "/course-catalog", grad: "from-blue-50 to-indigo-50", iconTone: "bg-blue-100 text-blue-600" },
            { label: "Learning Paths", icon: Target, to: "/learning-paths", grad: "from-violet-50 to-pink-50", iconTone: "bg-violet-100 text-violet-600" },
            { label: "My Certificates", icon: Award, to: "/certificates", grad: "from-amber-50 to-orange-50", iconTone: "bg-amber-100 text-amber-600" },
            { label: "View Reports", icon: TrendingUp, to: "/reports", grad: "from-emerald-50 to-teal-50", iconTone: "bg-emerald-100 text-emerald-600" },
          ].map((q) => (
            <Link
              key={q.label}
              to={q.to}
              className={`flex flex-col items-center gap-3 rounded-xl border bg-gradient-to-br ${q.grad} p-5 text-center transition hover:shadow-sm`}
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${q.iconTone}`}>
                <q.icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium">{q.label}</span>
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
