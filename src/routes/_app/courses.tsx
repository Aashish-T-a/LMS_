import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/courses")({
  head: () => ({ meta: [{ title: "Courses — LMS" }] }),
  component: () => <ModulePlaceholder title="Courses" subtitle="Manage the course library" />,
});
