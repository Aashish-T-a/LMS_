import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/users")({
  head: () => ({ meta: [{ title: "Users — LMS" }] }),
  component: () => <ModulePlaceholder title="Users" subtitle="Manage users across the organization" />,
});
