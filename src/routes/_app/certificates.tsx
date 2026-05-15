import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/certificates")({
  head: () => ({ meta: [{ title: "Certificates — LMS" }] }),
  component: () => <ModulePlaceholder title="Certificates" subtitle="Your earned certifications and credentials" />,
});
