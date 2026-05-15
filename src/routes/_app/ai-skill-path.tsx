import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/ai-skill-path")({
  head: () => ({ meta: [{ title: "AI Skill Path — LMS" }] }),
  component: () => <ModulePlaceholder title="AI Skill Path" subtitle="Personalized AI-recommended skill paths" />,
});
