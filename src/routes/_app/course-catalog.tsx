import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/module-placeholder";

export const Route = createFileRoute("/_app/course-catalog")({
  head: () => ({ meta: [{ title: "Course Catalog — LMS" }] }),
  component: () => <ModulePlaceholder title="Course Catalog" subtitle="Explore and enroll in courses to develop your skills" />,
});
