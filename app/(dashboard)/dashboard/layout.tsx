import { requireAdmin } from "@/lib/auth";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardNav } from "@/components/dashboard/DashboardNav";
import { AppBreadcrumb } from "@/components/dashboard/AppBreadcrumb";
import { Separator } from "@/components/ui/separator";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader adminName={admin.name} />

      <div className="flex min-h-[calc(100vh-4rem)]">
        <aside className="hidden w-64 border-r bg-muted/30 lg:block">
          <div className="sticky top-16 p-4">
            <DashboardNav />
          </div>
        </aside>

        <main className="flex-1">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
            <AppBreadcrumb />

            <Separator />

            <div className="lg:hidden">
              <DashboardNav />
              <Separator className="mt-6" />
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}