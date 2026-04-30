"use client";

import Link from "next/link";
import { Calendar, Clock, Edit, MapPin, Trash2, Users } from "lucide-react";
import { deleteSession } from "@/actions/sessions";
import type { CongressSession } from "@/types/session";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function formatDate(value: string) {
  if (!value) return "-";

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function SessionsTable({ sessions }: { sessions: CongressSession[] }) {
  async function handleDelete(id: string) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this session?"
    );

    if (!confirmDelete) return;

    await deleteSession(id);
  }

  return (
    <Card className="shadow-none">
      <CardHeader className="border-b">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-base">Registered sessions</CardTitle>
          <p className="text-sm text-muted-foreground">
            {sessions.length} session{sessions.length === 1 ? "" : "s"} found
          </p>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="hidden overflow-x-auto md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Session</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Presenters</TableHead>
                <TableHead>Start</TableHead>
                <TableHead className="w-[120px]" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell className="max-w-[360px]">
                    <div className="space-y-1">
                      <p className="font-medium leading-none">
                        {session.title}
                      </p>
                      <p className="line-clamp-2 text-sm text-muted-foreground">
                        {session.description}
                      </p>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      {session.location}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex max-w-[280px] flex-wrap gap-1">
                      {session.presenters.map((presenter) => (
                        <Badge key={presenter} variant="secondary">
                          {presenter}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      {formatDate(session.startTime)}
                    </div>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon">
                        <Link href={`/dashboard/sessions/${session.id}/edit`}>
                          <Edit className="h-4 w-4 text-muted-foreground" />
                        </Link>
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(session.id)}
                      >
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}

              {sessions.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-40 text-center text-muted-foreground"
                  >
                    No sessions registered yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="grid gap-3 p-4 md:hidden">
          {sessions.map((session) => (
            <div key={session.id} className="rounded-lg border p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <h3 className="font-medium leading-tight">{session.title}</h3>
                  <p className="line-clamp-3 text-sm text-muted-foreground">
                    {session.description}
                  </p>
                </div>

                <div className="flex shrink-0 gap-1">
                  <Button variant="ghost" size="icon">
                    <Link href={`/dashboard/sessions/${session.id}/edit`}>
                      <Edit className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(session.id)}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>

              <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {session.location}
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {formatDate(session.startTime)}
                </div>

                <div className="flex items-start gap-2">
                  <Users className="mt-0.5 h-4 w-4" />
                  <div className="flex flex-wrap gap-1">
                    {session.presenters.map((presenter) => (
                      <Badge key={presenter} variant="secondary">
                        {presenter}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {sessions.length === 0 && (
            <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
              No sessions registered yet.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}