import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "@/routes/login";

export const Route = createFileRoute("/admin/login")({
  component: () => <AuthScreen callbackURL="/admin" title="Admin sign in" />,
});
