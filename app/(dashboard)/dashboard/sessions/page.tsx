import Link from "next/link";
import { getSessions } from "@/actions/sessions";
import { SessionsTable } from "@/components/dashboard/SessionsTable";
import { Button } from "@/components/ui/button";

export default async function SessionsPage() {
  const sessions = await getSessions();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Sessions</h2>
          <p className="text-muted-foreground">
            Manage congress presentations and technical sessions.
          </p>
        </div>

        <Button>
          <Link href="/dashboard/sessions/new">New session</Link>
        </Button>
      </div>

      <SessionsTable sessions={sessions} />
    </div>
  );
}
