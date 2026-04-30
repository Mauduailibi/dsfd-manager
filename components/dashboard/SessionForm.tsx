import { CalendarDays, ImageIcon, MapPin, Type, Users } from "lucide-react";
import { createSession, updateSession } from "@/actions/sessions";
import type { CongressSession } from "@/types/session";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

type SessionFormProps = {
  session?: CongressSession;
};

function toDateTimeLocal(value?: string) {
  if (!value) return "";

  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60 * 1000);

  return localDate.toISOString().slice(0, 16);
}

export function SessionForm({ session }: SessionFormProps) {
  const isEditing = Boolean(session);

  async function action(formData: FormData) {
    "use server";

    if (session?.id) {
      await updateSession(session.id, formData);
      return;
    }

    await createSession(formData);
  }

  return (
    <Card className="shadow-none">
      <CardHeader className="border-b">
        <CardTitle className="text-base">Session information</CardTitle>
      </CardHeader>

      <CardContent className="p-6">
        <form action={action} className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="flex items-center gap-2">
                  <Type className="h-4 w-4 text-muted-foreground" />
                  Title
                </Label>
                <Input
                  id="title"
                  name="title"
                  defaultValue={session?.title}
                  placeholder="AI in Energy: The Future of Oil & Gas Operations"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  rows={7}
                  defaultValue={session?.description}
                  placeholder="Describe the session content, objectives and main topics."
                  required
                />
              </div>
            </div>

            <div className="rounded-lg border bg-muted/30 p-4">
              <p className="text-sm font-medium">Writing guidelines</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Keep titles concise and descriptions clear. This information will appear directly in the mobile app.
              </p>

              <Separator className="my-4" />

              <div className="space-y-3 text-sm text-muted-foreground">
                <p>Use English for all fields.</p>
                <p>Add each presenter on a separate line.</p>
                <p>Use the local event date and time.</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location" className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                Location
              </Label>
              <Input
                id="location"
                name="location"
                defaultValue={session?.location}
                placeholder="Main Auditorium"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl" className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-muted-foreground" />
                Image URL
              </Label>
              <Input
                id="imageUrl"
                name="imageUrl"
                defaultValue={session?.imageUrl}
                placeholder="https://..."
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="presenters" className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              Presenters
            </Label>
            <Textarea
              id="presenters"
              name="presenters"
              rows={5}
              defaultValue={session?.presenters.join("\n")}
              placeholder={`Dr. Sarah Johnson\nEng. Michael Torres`}
              required
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="startTime" className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                Start time
              </Label>
              <Input
                id="startTime"
                name="startTime"
                type="datetime-local"
                defaultValue={toDateTimeLocal(session?.startTime)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endTime" className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                End time
              </Label>
              <Input
                id="endTime"
                name="endTime"
                type="datetime-local"
                defaultValue={toDateTimeLocal(session?.endTime)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
            <Button type="submit">
              {isEditing ? "Save changes" : "Create session"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}