import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/reports")({
  head: () => ({ meta: [{ title: "Reports — LMS" }] }),
  component: () => <ModulePlaceholder title="Reports" subtitle="Learning analytics and exportable reports" />,
});
