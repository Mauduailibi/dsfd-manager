import { SessionForm } from "@/components/dashboard/SessionForm";

export default function NewSessionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">New session</h2>
        <p className="text-muted-foreground">
          Create a new congress presentation.
        </p>
      </div>

      <SessionForm />
    </div>
  );
}
