import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/certifications")({
  head: () => ({ meta: [{ title: "Certifications — LMS" }] }),
  component: () => <ModulePlaceholder title="Certifications" subtitle="Manage certification programs" />,
});
