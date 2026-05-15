import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/workforce-planning")({
  head: () => ({ meta: [{ title: "Workforce Planning — LMS" }] }),
  component: () => <ModulePlaceholder title="Workforce Planning" subtitle="Future roles, skill gaps and talent readiness" />,
});
