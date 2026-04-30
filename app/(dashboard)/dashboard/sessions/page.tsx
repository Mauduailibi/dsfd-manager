import Link from "next/link";
import { Plus } from "lucide-react";
import { getSessions } from "@/actions/sessions";
import { SessionsTable } from "@/components/dashboard/SessionsTable";
import { Button } from "@/components/ui/button";

export default async function SessionsPage() {
  const sessions = await getSessions();

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Sessions
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Create, view and manage all congress presentations displayed in the mobile app.
          </p>
        </div>

        <Button>
          <Link href="/dashboard/sessions/new" className="flex items-center">
            <Plus className="mr-2 h-4 w-4" />
            New session
          </Link>
        </Button>
      </div>

      <SessionsTable sessions={sessions} />
    </div>
  );
}