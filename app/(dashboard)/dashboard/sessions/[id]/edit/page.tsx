import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getSessionById, updateSession } from "@/actions/sessions";
import { SessionForm } from "@/components/dashboard/SessionForm";
import { Button } from "@/components/ui/button";

type EditSessionPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditSessionPage({ params }: EditSessionPageProps) {
  const { id } = await params;
  const session = await getSessionById(id);

  if (!session) {
    notFound();
  }

  const updateSessionWithId = updateSession.bind(null, id);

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
            Edit session
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Update the presentation information displayed in the mobile app.
          </p>
        </div>
      </div>

      <SessionForm session={session} action={updateSessionWithId} />
    </div>
  );
}