import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/my-team")({
  head: () => ({ meta: [{ title: "My Team — LMS" }] }),
  component: () => <ModulePlaceholder title="My Team" subtitle="Track your team's learning progress" />,
});
