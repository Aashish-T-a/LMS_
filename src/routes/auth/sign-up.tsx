import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth/sign-up")({
  head: () => ({ meta: [{ title: "Sign up — LMS" }] }),
  component: SignUpPage,
});

function SignUpPage() {
  return (
    <div className="min-h-screen w-full bg-background px-4 py-10">
      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold">Create an Account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Join our learning platform today</p>
        </div>

        <div className="w-full rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="flex items-start gap-2">
            <Info className="mt-0.5 h-4 w-4 text-amber-600 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-amber-900">Demo Mode Active</div>
              <p className="mt-0.5 text-xs text-amber-800">
                Registration is disabled in demo mode. Please use one of the pre-configured demo accounts to sign in.
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full rounded-xl border border-border bg-card p-6"
        >
          <h2 className="text-xl font-bold">Sign up</h2>
          <p className="mt-1 text-sm text-muted-foreground">Fill in your details to create your account</p>
          <div className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" placeholder="Jane Doe" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@company.com" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" />
            </div>
            <Button type="submit" className="w-full" disabled>
              Create account
            </Button>
          </div>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Use a demo account instead?{" "}
          <Link to="/auth/login" className="font-medium text-foreground underline underline-offset-2">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
