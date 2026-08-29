import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AdminGate } from "@/components/admin/gate";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/admin/login") return <Outlet />;
  return (
    <AdminGate>
      <Outlet />
    </AdminGate>
  );
}
