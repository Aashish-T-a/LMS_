import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/sessions")({
  head: () => ({ meta: [{ title: "Sessions — LMS" }] }),
  component: () => <ModulePlaceholder title="Sessions" subtitle="Live training sessions and workshops" />,
});
