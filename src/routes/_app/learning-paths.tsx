import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/learning-paths")({
  head: () => ({ meta: [{ title: "Learning Paths — LMS" }] }),
  component: () => <ModulePlaceholder title="Learning Paths" subtitle="Curated learning journeys to master new skills" />,
});
