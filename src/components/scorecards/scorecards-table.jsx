"use client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom";

import { useFixtures } from "@/hooks/use-fixtures"
import { useTeams } from "@/hooks/use-teams"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Badge } from "@/components/ui/badge"
import { ClipboardEdit } from "lucide-react"

export function ScorecardsTable() {
  const router = useRouter()
  const { fixtures, isLoading } = useFixtures()
  const { teams } = useTeams()

  const getTeamName = (teamId) => {
    const team = teams.find((t) => t.id === teamId)
    return team ? team.name : "Unknown Team"
  }

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!fixtures || fixtures.length === 0) {
    return (
      <div className="rounded-md border">
        <div className="p-8 text-center text-muted-foreground">
          No fixtures found. Create fixtures to manage scorecards.
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Match</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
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
              <TableCell>{new Date(fixture.date).toLocaleDateString()}</TableCell>
              <TableCell>
                <Badge variant={fixture.scorecard ? "success" : "secondary"}>
                  {fixture.scorecard ? "Completed" : "Pending"}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1"
                  onClick={() => router.push(`/dashboard/scorecards/${fixture.id}`)}
                >
                  <ClipboardEdit className="h-4 w-4" />
                  {fixture.scorecard ? "Update Scorecard" : "Create Scorecard"}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

