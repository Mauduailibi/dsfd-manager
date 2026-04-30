import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createSession } from "@/actions/sessions";
import { SessionForm } from "@/components/dashboard/SessionForm";
import { Button } from "@/components/ui/button";

export default function NewSessionPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <Button variant="ghost" size="sm" className="w-fit px-0">
          <Link href="/dashboard/sessions" className="flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to sessions
          </Link>
        </Button>

        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            New session
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Add a new presentation to the congress schedule.
          </p>
        </div>
      </div>

      <SessionForm action={createSession} />
    </div>
  );
}