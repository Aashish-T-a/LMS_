import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings — LMS" }] }),
  component: () => <ModulePlaceholder title="Settings" subtitle="Configure platform preferences" />,
});
