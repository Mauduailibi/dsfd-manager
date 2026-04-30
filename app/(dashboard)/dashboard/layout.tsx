import { requireAdmin } from "@/lib/auth";
import { DashboardNav } from "@/components/dashboard/DashboardNav";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();

  return (
    <main className="min-h-screen bg-muted/40">
      <DashboardHeader adminName={admin.name} />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-[220px_1fr]">
        <DashboardNav />

        <section>{children}</section>
      </div>
    </main>
  );
}
