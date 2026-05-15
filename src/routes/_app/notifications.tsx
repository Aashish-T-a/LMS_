import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/notifications")({
  head: () => ({ meta: [{ title: "Notifications — LMS" }] }),
  component: () => <ModulePlaceholder title="Notifications" subtitle="All system and learning notifications" />,
});
