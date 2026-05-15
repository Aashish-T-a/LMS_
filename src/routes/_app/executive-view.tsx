import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/executive-view")({
  head: () => ({ meta: [{ title: "Executive View — LMS" }] }),
  component: () => <ModulePlaceholder title="Executive View" subtitle="High-level metrics for leadership" />,
});
