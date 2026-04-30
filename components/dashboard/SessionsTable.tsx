"use client";

import { deleteSession } from "@/actions/sessions";
import type { CongressSession } from "@/types/session";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
      "Are you sure you want to delete this session?",
    );

    if (!confirmDelete) return;

    await deleteSession(id);
  }

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Presenters</TableHead>
            <TableHead>Start</TableHead>
            <TableHead className="w-30" />
          </TableRow>
        </TableHeader>

        <TableBody>
          {sessions.map((session) => (
            <TableRow key={session.id}>
              <TableCell className="font-medium">{session.title}</TableCell>
              <TableCell>{session.location}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {session.presenters.map((presenter) => (
                    <Badge key={presenter} variant="secondary">
                      {presenter}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell>{formatDate(session.startTime)}</TableCell>
              <TableCell className="text-right">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(session.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}

          {sessions.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={5}
                className="py-10 text-center text-muted-foreground"
              >
                No sessions registered yet.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Card>
  );
}
