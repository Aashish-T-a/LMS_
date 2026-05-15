import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/assignments")({
  head: () => ({ meta: [{ title: "Assignments — LMS" }] }),
  component: () => <ModulePlaceholder title="Assignments" subtitle="Manage course and learning assignments" />,
});
