import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/integrations")({
  head: () => ({ meta: [{ title: "Integrations — LMS" }] }),
  component: () => <ModulePlaceholder title="Integrations" subtitle="Connect external tools and providers" />,
});
