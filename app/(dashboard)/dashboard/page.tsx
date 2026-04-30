import { CalendarDays, Heart, Users } from "lucide-react";
import { getDashboardStats } from "@/actions/dashboard";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Overview
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Monitor users, congress sessions and saved favorites from the mobile application.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Registered users"
          value={stats.usersCount}
          icon={Users}
          description="Users created in the mobile app"
        />

        <StatCard
          title="Registered sessions"
          value={stats.sessionsCount}
          icon={CalendarDays}
          description="Congress sessions available"
        />

        <StatCard
          title="Total favorites"
          value={stats.favoritesCount}
          icon={Heart}
          description="Sessions saved by users"
        />
      </div>

    </div>
  );
}