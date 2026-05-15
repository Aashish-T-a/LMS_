import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/departments")({
  head: () => ({ meta: [{ title: "Departments — LMS" }] }),
  component: () => <ModulePlaceholder title="Departments" subtitle="Manage departments and reporting structure" />,
});
