import { createFileRoute } from "@tanstack/react-router";
import { TestimonialForm } from "@/components/admin/TestimonialForm";

export const Route = createFileRoute("/_authenticated/admin/iskustva/$id")({
  component: EditTestimonial,
});

function EditTestimonial() {
  const { id } = Route.useParams();
  return <TestimonialForm id={id} />;
}
