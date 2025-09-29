"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";

import { useFixtures } from "@/hooks/use-fixtures"
import { useTeams } from "@/hooks/use-teams"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FormField } from "@/components/ui/form-field"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export function FixtureForm({ id }) {
  const router = useRouter()
  const { getFixture, createFixture, updateFixture } = useFixtures()
  const { teams } = useTeams()
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(!!id)

  const [formData, setFormData] = useState({
    matchType: "T20",
    teamA: "",
    teamB: "",
    date: "",
    time: "",
    venue: "",
  })

  useEffect(() => {
    const fetchFixture = async () => {
      if (id) {
        try {
          const fixture = await getFixture(id)
          if (fixture) {
            setFormData({
              matchType: fixture.matchType,
              teamA: fixture.teamA,
              teamB: fixture.teamB,
              date: fixture.date,
              time: fixture.time,
              venue: fixture.venue,
            })
          }
        } catch (error) {
          console.error("Error fetching fixture:", error)
        } finally {
          setIsFetching(false)
        }
      }
    }

    fetchFixture()
  }, [id, getFixture])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (id) {
        await updateFixture(id, formData)
      } else {
        await createFixture(formData)
      }
      router.push("/dashboard/fixtures")
    } catch (error) {
      console.error("Error saving fixture:", error)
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
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="matchType">Match Type</Label>
              <Select value={formData.matchType} onValueChange={(value) => handleSelectChange("matchType", value)}>
                <SelectTrigger id="matchType">
                  <SelectValue placeholder="Select match type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="T20">T20</SelectItem>
                  <SelectItem value="ODI">ODI</SelectItem>
                  <SelectItem value="Test">Test</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="teamA">Team A</Label>
              <Select value={formData.teamA} onValueChange={(value) => handleSelectChange("teamA", value)}>
                <SelectTrigger id="teamA">
                  <SelectValue placeholder="Select team" />
                </SelectTrigger>
                <SelectContent>
                  {teams.map((team) => (
                    <SelectItem key={team.id} value={team.id}>
                      {team.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="teamB">Team B</Label>
              <Select value={formData.teamB} onValueChange={(value) => handleSelectChange("teamB", value)}>
                <SelectTrigger id="teamB">
                  <SelectValue placeholder="Select team" />
                </SelectTrigger>
                <SelectContent>
                  {teams.map((team) => (
                    <SelectItem key={team.id} value={team.id} disabled={team.id === formData.teamA}>
                      {team.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <FormField label="Date" name="date" type="date" value={formData.date} onChange={handleChange} required />

            <FormField label="Time" name="time" type="time" value={formData.time} onChange={handleChange} required />

            <FormField
              label="Venue"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
              placeholder="Enter venue"
              required
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/dashboard/fixtures")}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <LoadingSpinner className="mr-2 h-4 w-4" />
                  {id ? "Updating..." : "Creating..."}
                </>
              ) : id ? (
                "Update Fixture"
              ) : (
                "Create Fixture"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

