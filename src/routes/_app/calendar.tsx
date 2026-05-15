import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/calendar")({
  head: () => ({ meta: [{ title: "Calendar — LMS" }] }),
  component: () => <ModulePlaceholder title="Calendar" subtitle="Upcoming sessions, deadlines and events" />,
});
