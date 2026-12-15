import { createFileRoute } from "@tanstack/react-router";
import { TestimonialForm } from "@/components/admin/TestimonialForm";

export const Route = createFileRoute("/_authenticated/admin/iskustva/novi")({
  component: () => <TestimonialForm />,
});
