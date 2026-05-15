import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/audit-logs")({
  head: () => ({ meta: [{ title: "Audit Logs — LMS" }] }),
  component: () => <ModulePlaceholder title="Audit Logs" subtitle="System and user activity history" />,
});
