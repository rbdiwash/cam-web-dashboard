"use client"

import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useFixtures } from "@/hooks/use-fixtures"
import { usePlayers } from "@/hooks/use-players"
import { useTeams } from "@/hooks/use-teams"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FormField } from "@/components/ui/form-field"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function ScorecardEditor({ id }) {
  const navigate = useNavigate()
  const { getFixture, updateFixture } = useFixtures()
  const { players } = usePlayers()
  const { teams } = useTeams()
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)
  const [fixture, setFixture] = useState(null)
  const [teamAPlayers, setTeamAPlayers] = useState([])
  const [teamBPlayers, setTeamBPlayers] = useState([])
  const [scorecard, setScorecard] = useState({
    teamAScore: 0,
    teamBScore: 0,
    teamAWickets: 0,
    teamBWickets: 0,
    teamAOvers: 0,
    teamBOvers: 0,
    result: "",
    playerStats: [],
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fixtureData = await getFixture(id)
        setFixture(fixtureData)

        // Filter players by team
        const teamA = players.filter((p) => p.teamId === fixtureData.teamA)
        const teamB = players.filter((p) => p.teamId === fixtureData.teamB)

        setTeamAPlayers(teamA)
        setTeamBPlayers(teamB)

        // Initialize player stats if not already present
        if (fixtureData.scorecard) {
          setScorecard(fixtureData.scorecard)
        } else {
          const initialPlayerStats = [
            ...teamA.map((p) => ({
              playerId: p.id,
              teamId: fixtureData.teamA,
              runs: 0,
              wickets: 0,
              balls: 0,
              overs: 0,
            })),
            ...teamB.map((p) => ({
              playerId: p.id,
              teamId: fixtureData.teamB,
              runs: 0,
              wickets: 0,
              balls: 0,
              overs: 0,
            })),
          ]

          setScorecard((prev) => ({
            ...prev,
            playerStats: initialPlayerStats,
          }))
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setIsFetching(false)
      }
    }

    fetchData()
  }, [id, getFixture, players])

  const handleScoreChange = (e) => {
    const { name, value } = e.target
    setScorecard((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePlayerStatChange = (playerId, field, value) => {
    setScorecard((prev) => ({
      ...prev,
      playerStats: prev.playerStats.map((stat) =>
        stat.playerId === playerId ? { ...stat, [field]: Number.parseInt(value) || 0 } : stat,
      ),
    }))
  }

  const getTeamName = (teamId) => {
    const team = teams.find((t) => t.id === teamId)
    return team ? team.name : "Unknown Team"
  }

  const getPlayerName = (playerId) => {
    const player = players.find((p) => p.id === playerId)
    return player ? player.fullName : "Unknown Player"
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await updateFixture(id, {
        ...fixture,
        scorecard,
      })
      navigate("/dashboard/scorecards")
    } catch (error) {
      console.error("Error saving scorecard:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isFetching) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>
            Match: {getTeamName(fixture.teamA)} vs {getTeamName(fixture.teamB)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <FormField
              label={`${getTeamName(fixture.teamA)} Score`}
              name="teamAScore"
              type="number"
              value={scorecard.teamAScore}
              onChange={handleScoreChange}
            />
            <FormField
              label={`${getTeamName(fixture.teamA)} Wickets`}
              name="teamAWickets"
              type="number"
              min="0"
              max="10"
              value={scorecard.teamAWickets}
              onChange={handleScoreChange}
            />
            <FormField
              label={`${getTeamName(fixture.teamA)} Overs`}
              name="teamAOvers"
              type="number"
              step="0.1"
              value={scorecard.teamAOvers}
              onChange={handleScoreChange}
            />
            <div className="md:col-span-2 lg:col-span-4">
              <hr className="my-4" />
            </div>
            <FormField
              label={`${getTeamName(fixture.teamB)} Score`}
              name="teamBScore"
              type="number"
              value={scorecard.teamBScore}
              onChange={handleScoreChange}
            />
            <FormField
              label={`${getTeamName(fixture.teamB)} Wickets`}
              name="teamBWickets"
              type="number"
              min="0"
              max="10"
              value={scorecard.teamBWickets}
              onChange={handleScoreChange}
            />
            <FormField
              label={`${getTeamName(fixture.teamB)} Overs`}
              name="teamBOvers"
              type="number"
              step="0.1"
              value={scorecard.teamBOvers}
              onChange={handleScoreChange}
            />
            <FormField
              label="Match Result"
              name="result"
              value={scorecard.result}
              onChange={handleScoreChange}
              placeholder="E.g., Team A won by 5 wickets"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Player Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="teamA">
            <TabsList className="mb-4">
              <TabsTrigger value="teamA">{getTeamName(fixture.teamA)}</TabsTrigger>
              <TabsTrigger value="teamB">{getTeamName(fixture.teamB)}</TabsTrigger>
            </TabsList>

            <TabsContent value="teamA">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Player</TableHead>
                    <TableHead>Runs</TableHead>
                    <TableHead>Balls</TableHead>
                    <TableHead>Wickets</TableHead>
                    <TableHead>Overs</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scorecard.playerStats
                    .filter((stat) => stat.teamId === fixture.teamA)
                    .map((stat) => (
                      <TableRow key={stat.playerId}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{getPlayerName(stat.playerId).substring(0, 2)}</AvatarFallback>
                            </Avatar>
                            <span>{getPlayerName(stat.playerId)}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            value={stat.runs}
                            onChange={(e) => handlePlayerStatChange(stat.playerId, "runs", e.target.value)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            value={stat.balls}
                            onChange={(e) => handlePlayerStatChange(stat.playerId, "balls", e.target.value)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            value={stat.wickets}
                            onChange={(e) => handlePlayerStatChange(stat.playerId, "wickets", e.target.value)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            step="0.1"
                            value={stat.overs}
                            onChange={(e) => handlePlayerStatChange(stat.playerId, "overs", e.target.value)}
                            className="w-20"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TabsContent>

            <TabsContent value="teamB">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Player</TableHead>
                    <TableHead>Runs</TableHead>
                    <TableHead>Balls</TableHead>
                    <TableHead>Wickets</TableHead>
                    <TableHead>Overs</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scorecard.playerStats
                    .filter((stat) => stat.teamId === fixture.teamB)
                    .map((stat) => (
                      <TableRow key={stat.playerId}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{getPlayerName(stat.playerId).substring(0, 2)}</AvatarFallback>
                            </Avatar>
                            <span>{getPlayerName(stat.playerId)}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            value={stat.runs}
                            onChange={(e) => handlePlayerStatChange(stat.playerId, "runs", e.target.value)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            value={stat.balls}
                            onChange={(e) => handlePlayerStatChange(stat.playerId, "balls", e.target.value)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            value={stat.wickets}
                            onChange={(e) => handlePlayerStatChange(stat.playerId, "wickets", e.target.value)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            step="0.1"
                            value={stat.overs}
                            onChange={(e) => handlePlayerStatChange(stat.playerId, "overs", e.target.value)}
                            className="w-20"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="flex justify-end space-x-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/dashboard/scorecards")}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? (
            <>
              <LoadingSpinner className="mr-2 h-4 w-4" />
              Saving...
            </>
          ) : (
            "Save Scorecard"
          )}
        </Button>
      </div>
    </div>
  )
}

