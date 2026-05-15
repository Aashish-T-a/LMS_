import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/my-learning")({
  head: () => ({ meta: [{ title: "My Learning — LMS" }] }),
  component: () => <ModulePlaceholder title="My Learning" subtitle="Track your progress and continue your learning journey" />,
});
