"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Pencil, Trash, ClipboardEdit } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useFixtures } from "@/hooks/use-fixtures";
import { useTeams } from "@/hooks/use-teams";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Badge } from "@/components/ui/badge";

export function FixturesTable() {
  const navigate = useNavigate();
  const { fixtures, isLoading, deleteFixture } = useFixtures();
  const { teams } = useTeams();
  const [isDeleting, setIsDeleting] = useState(null);

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this fixture?")) {
      setIsDeleting(id);
      await deleteFixture(id);
      setIsDeleting(null);
    }
  };

  const getTeamName = (teamId) => {
    const team = teams.find((t) => t.id === teamId);
    return team ? team.name : "Unknown Team";
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!fixtures || fixtures.length === 0) {
    return (
      <div className="rounded-md border">
        <div className="p-8 text-center text-muted-foreground">
          No fixtures found. Create one to get started.
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Match</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Date & Time</TableHead>
            <TableHead className="hidden md:table-cell">Venue</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fixtures.map((fixture) => (
            <TableRow key={fixture.id}>
              <TableCell>
                <div className="font-medium">
                  {getTeamName(fixture.teamA)} vs {getTeamName(fixture.teamB)}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{fixture.matchType}</Badge>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  {new Date(fixture.date).toLocaleDateString()}
                </div>
                <div className="text-xs text-muted-foreground">
                  {fixture.time}
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {fixture.venue}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() =>
                        navigate(`/dashboard/fixtures/${fixture.id}`)
                      }
                    >
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() =>
                        navigate(`/dashboard/scorecards/${fixture.id}`)
                      }
                    >
                      <ClipboardEdit className="mr-2 h-4 w-4" />
                      Update Scorecard
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDelete(fixture.id)}
                      disabled={isDeleting === fixture.id}
                    >
                      {isDeleting === fixture.id ? (
                        <>
                          <LoadingSpinner className="mr-2 h-4 w-4" />
                          Deleting...
                        </>
                      ) : (
                        <>
                          <Trash className="mr-2 h-4 w-4" />
                          Delete
                        </>
                      )}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
