"use client"

import { useEffect } from "react"
import { useCrud } from "./use-crud"

export function useFixtures() {
  const {
    data: fixtures,
    isLoading,
    error,
    mockCreate,
    mockGetAll,
    mockGetOne,
    mockUpdate,
    mockRemove,
  } = useCrud("fixtures")

  // Mock data for development
  const mockFixtures = [
    {
      id: "1",
      matchType: "T20",
      teamA: "1", // Team ID
      teamB: "2", // Team ID
      date: "2025-04-10",
      time: "14:00",
      venue: "Central Stadium",
      createdAt: "2023-01-15T00:00:00.000Z",
      scorecard: {
        teamAScore: 186,
        teamBScore: 184,
        teamAWickets: 4,
        teamBWickets: 8,
        teamAOvers: 20,
        teamBOvers: 20,
        result: "Royal Challengers won by 2 runs",
        playerStats: [
          { playerId: "1", teamId: "1", runs: 82, wickets: 0, balls: 49, overs: 0 },
          { playerId: "4", teamId: "1", runs: 12, wickets: 3, balls: 8, overs: 4 },
          { playerId: "2", teamId: "2", runs: 65, wickets: 0, balls: 42, overs: 0 },
        ],
      },
    },
    {
      id: "2",
      matchType: "ODI",
      teamA: "2", // Team ID
      teamB: "3", // Team ID
      date: "2025-04-12",
      time: "15:30",
      venue: "East End Ground",
      createdAt: "2023-02-10T00:00:00.000Z",
      scorecard: {
        teamAScore: 287,
        teamBScore: 253,
        teamAWickets: 6,
        teamBWickets: 10,
        teamAOvers: 50,
        teamBOvers: 48.2,
        result: "Super Kings won by 34 runs",
        playerStats: [
          { playerId: "2", teamId: "2", runs: 102, wickets: 0, balls: 112, overs: 0 },
          { playerId: "5", teamId: "2", runs: 45, wickets: 2, balls: 38, overs: 10 },
          { playerId: "3", teamId: "3", runs: 87, wickets: 0, balls: 92, overs: 0 },
        ],
      },
    },
    {
      id: "3",
      matchType: "T20",
      teamA: "1", // Team ID
      teamB: "3", // Team ID
      date: "2025-04-15",
      time: "10:00",
      venue: "North Park",
      createdAt: "2023-03-05T00:00:00.000Z",
    },
    {
      id: "4",
      matchType: "Test",
      teamA: "4", // Team ID
      teamB: "5", // Team ID
      date: "2025-04-20",
      time: "09:30",
      venue: "International Stadium",
      createdAt: "2023-04-12T00:00:00.000Z",
    },
    {
      id: "5",
      matchType: "T20",
      teamA: "3", // Team ID
      teamB: "5", // Team ID
      date: "2025-04-25",
      time: "18:00",
      venue: "City Arena",
      createdAt: "2023-05-20T00:00:00.000Z",
    },
  ]

  // Initialize with mock data
  useEffect(() => {
    const loadMockData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate API delay
      mockGetAll(mockFixtures)
    }

    loadMockData()
  }, [])

  const getFixture = async (id) => {
    return mockGetOne(id, mockFixtures)
  }

  const createFixture = async (data) => {
    return mockCreate(data)
  }

  const updateFixture = async (id, data) => {
    return mockUpdate(id, data, mockFixtures)
  }

  const deleteFixture = async (id) => {
    return mockRemove(id)
  }

  return {
    fixtures,
    isLoading,
    error,
    getFixture,
    createFixture,
    updateFixture,
    deleteFixture,
  }
}

