import { getDashboardStats } from "@/actions/dashboard";
import { StatCard } from "@/components/dashboard/StatCard";
import { CalendarDays, Heart, Users } from "lucide-react";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Overview</h2>
        <p className="text-muted-foreground">
          General numbers from the congress app.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Registered users"
          value={stats.usersCount}
          icon={Users}
        />
        <StatCard
          title="Registered sessions"
          value={stats.sessionsCount}
          icon={CalendarDays}
        />
        <StatCard
          title="Total favorites"
          value={stats.favoritesCount}
          icon={Heart}
        />
      </div>
    </div>
  );
}
