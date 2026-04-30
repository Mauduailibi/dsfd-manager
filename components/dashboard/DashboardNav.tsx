import Link from "next/link";
import { CalendarDays, LayoutDashboard } from "lucide-react";
import { Card } from "@/components/ui/card";

export function DashboardNav() {
  return (
    <Card className="h-fit p-3">
      <nav className="space-y-1">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
        >
          <LayoutDashboard className="h-4 w-4" />
          Overview
        </Link>

        <Link
          href="/dashboard/sessions"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
        >
          <CalendarDays className="h-4 w-4" />
          Sessions
        </Link>
      </nav>
    </Card>
  );
}
