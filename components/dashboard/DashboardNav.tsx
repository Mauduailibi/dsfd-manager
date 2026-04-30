import Link from "next/link";
import { CalendarDays, LayoutDashboard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const items = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Sessions",
    href: "/dashboard/sessions",
    icon: CalendarDays,
  },
];

export function DashboardNav() {
  return (
    <Card className="border shadow-none">
      <CardContent className="p-2">
        <nav className="grid gap-1">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
                {item.title}
              </Link>
            );
          })}
        </nav>
      </CardContent>
    </Card>
  );
}