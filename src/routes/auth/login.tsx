import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { GraduationCap, Info } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth/login")({
  head: () => ({ meta: [{ title: "Sign in — LMS" }] }),
  component: LoginPage,
});

const demo = [
  { name: "System Administrator", email: "admin@lms.com", role: "Admin", tone: "bg-foreground text-background" },
  { name: "Sarah Johnson", email: "manager@lms.com", role: "Manager", tone: "bg-foreground text-background" },
  { name: "Dr. Michael Chen", email: "instructor@lms.com", role: "Instructor", tone: "bg-amber-100 text-amber-700 border border-amber-200" },
  { name: "John Smith", email: "learner@lms.com", role: "Learner", tone: "bg-amber-100 text-amber-700 border border-amber-200" },
  { name: "Emily Davis", email: "hr@lms.com", role: "HR", tone: "bg-rose-100 text-rose-700 border border-rose-200" },
];

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@lms.com");
  const [password, setPassword] = useState("demo1234");

  const fill = (e: string) => { setEmail(e); setPassword("demo1234"); };

  return (
    <div className="min-h-screen w-full bg-background px-4 py-10">
      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold">Learning Management System</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to access your learning dashboard</p>
        </div>

        <div className="w-full rounded-xl border border-blue-200 bg-blue-50/70 p-4">
          <div className="flex items-start gap-2">
            <Info className="mt-0.5 h-4 w-4 text-blue-600 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-blue-900">Demo Mode</div>
              <p className="mt-0.5 text-xs text-blue-800">
                Click any account below to auto-fill credentials, then click Sign in.
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); navigate({ to: "/dashboard" }); }}
          className="w-full rounded-xl border border-border bg-card p-6"
        >
          <h2 className="text-xl font-bold">Welcome back</h2>
          <p className="mt-1 text-sm text-muted-foreground">Enter your credentials to sign in</p>
          <div className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" className="w-full">Sign in</Button>
          </div>
        </form>

        <div className="w-full rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">Demo Accounts</span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
              Click to autofill
            </span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {demo.map((d) => (
              <li key={d.email}>
                <button
                  onClick={() => fill(d.email)}
                  className="flex w-full items-center justify-between rounded-lg border border-border px-4 py-3 text-left transition hover:bg-muted/40"
                >
                  <div>
                    <div className="text-sm font-semibold">{d.name}</div>
                    <div className="text-xs text-muted-foreground">{d.email}</div>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${d.tone}`}>{d.role}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link to="/auth/sign-up" className="font-medium text-foreground underline underline-offset-2">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
