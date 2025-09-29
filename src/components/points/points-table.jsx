"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTeams } from "@/hooks/use-teams"
import { useTournaments } from "@/hooks/use-tournaments"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { Save } from "lucide-react"

export function PointsTable() {
  const { teams, isLoading: teamsLoading } = useTeams()
  const { tournaments, isLoading: tournamentsLoading } = useTournaments()
  const [selectedTournament, setSelectedTournament] = useState("")
  const [points, setPoints] = useState([])
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (tournaments && tournaments.length > 0 && !selectedTournament) {
      setSelectedTournament(tournaments[0].id)
    }
  }, [tournaments, selectedTournament])

  useEffect(() => {
    if (selectedTournament && teams) {
      // Initialize points table with teams
      const initialPoints = teams.map((team) => ({
        teamId: team.id,
        played: Math.floor(Math.random() * 10),
        won: Math.floor(Math.random() * 8),
        lost: Math.floor(Math.random() * 5),
        tied: Math.floor(Math.random() * 2),
        points: Math.floor(Math.random() * 16),
        nrr: (Math.random() * 2 - 1).toFixed(3),
      }))

      // Sort by points
      initialPoints.sort((a, b) => b.points - a.points)

      setPoints(initialPoints)
    }
  }, [selectedTournament, teams])

  const handlePointsChange = (teamId, field, value) => {
    setPoints((prev) =>
      prev.map((p) =>
        p.teamId === teamId ? { ...p, [field]: field === "nrr" ? value : Number.parseInt(value) || 0 } : p,
      ),
    )
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // In a real app, you would save to your backend
      await new Promise((resolve) => setTimeout(resolve, 1000))
      // Sort by points after saving
      const sortedPoints = [...points].sort((a, b) => b.points - a.points)
      setPoints(sortedPoints)
    } catch (error) {
      console.error("Error saving points table:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const getTeamName = (teamId) => {
    const team = teams.find((t) => t.id === teamId)
    return team ? team.name : "Unknown Team"
  }

  const getTeamLogo = (teamId) => {
    const team = teams.find((t) => t.id === teamId)
    return team ? team.logo : "/placeholder.svg"
  }

  const getTeamAbbreviation = (teamId) => {
    const team = teams.find((t) => t.id === teamId)
    return team ? team.abbreviation : "UNK"
  }

  if (teamsLoading || tournamentsLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!tournaments || tournaments.length === 0) {
    return (
      <div className="rounded-md border">
        <div className="p-8 text-center text-muted-foreground">
          No tournaments found. Create a tournament to manage points table.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Tournament Points Table</CardTitle>
          <div className="flex items-center gap-4">
            <div className="w-64">
              <Label htmlFor="tournament">Select Tournament</Label>
              <Select value={selectedTournament} onValueChange={setSelectedTournament}>
                <SelectTrigger id="tournament">
                  <SelectValue placeholder="Select tournament" />
                </SelectTrigger>
                <SelectContent>
                  {tournaments.map((tournament) => (
                    <SelectItem key={tournament.id} value={tournament.id}>
                      {tournament.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleSave} disabled={isSaving} className="mt-5">
              {isSaving ? (
                <>
                  <LoadingSpinner className="mr-2 h-4 w-4" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Position</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Played</TableHead>
                <TableHead>Won</TableHead>
                <TableHead>Lost</TableHead>
                <TableHead>Tied</TableHead>
                <TableHead>Points</TableHead>
                <TableHead>NRR</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {points.map((point, index) => (
                <TableRow key={point.teamId}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={getTeamLogo(point.teamId)} alt={getTeamName(point.teamId)} />
                        <AvatarFallback>{getTeamAbbreviation(point.teamId)}</AvatarFallback>
                      </Avatar>
                      <span>{getTeamName(point.teamId)}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      value={point.played}
                      onChange={(e) => handlePointsChange(point.teamId, "played", e.target.value)}
                      className="w-16"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      value={point.won}
                      onChange={(e) => handlePointsChange(point.teamId, "won", e.target.value)}
                      className="w-16"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      value={point.lost}
                      onChange={(e) => handlePointsChange(point.teamId, "lost", e.target.value)}
                      className="w-16"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      value={point.tied}
                      onChange={(e) => handlePointsChange(point.teamId, "tied", e.target.value)}
                      className="w-16"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      value={point.points}
                      onChange={(e) => handlePointsChange(point.teamId, "points", e.target.value)}
                      className="w-16"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.001"
                      value={point.nrr}
                      onChange={(e) => handlePointsChange(point.teamId, "nrr", e.target.value)}
                      className="w-20"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

