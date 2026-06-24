import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppLayout } from "@/components/layout/AppLayout";

export const Route = createFileRoute("/_app")({
  component: () => <AppLayout />,
});

// AppLayout itself renders <Outlet /> — silence unused warning
void Outlet;
