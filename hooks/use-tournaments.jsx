"use client"

import { useEffect } from "react"
import { useCrud } from "./use-crud"

export function useTournaments() {
  const {
    data: tournaments,
    isLoading,
    error,
    mockCreate,
    mockGetAll,
    mockGetOne,
    mockUpdate,
    mockRemove,
  } = useCrud("tournaments")

  // Mock data for development
  const mockTournaments = [
    {
      id: "1",
      name: "Premier League 2025",
      logo: "/placeholder.svg",
      startDate: "2025-03-01",
      endDate: "2025-04-30",
      matchType: "limited over",
      totalPlayers: 11,
      ballType: "leather",
      pitchType: "turf",
      createdAt: "2023-01-15T00:00:00.000Z",
    },
    {
      id: "2",
      name: "T20 Championship",
      logo: "/placeholder.svg",
      startDate: "2025-05-15",
      endDate: "2025-06-20",
      matchType: "limited over",
      totalPlayers: 11,
      ballType: "leather",
      pitchType: "turf",
      createdAt: "2023-02-10T00:00:00.000Z",
    },
    {
      id: "3",
      name: "Test Series 2025",
      logo: "/placeholder.svg",
      startDate: "2025-07-10",
      endDate: "2025-08-15",
      matchType: "test",
      totalPlayers: 11,
      ballType: "leather",
      pitchType: "turf",
      createdAt: "2023-03-05T00:00:00.000Z",
    },
    {
      id: "4",
      name: "ODI World Cup 2025",
      logo: "/placeholder.svg",
      startDate: "2025-09-01",
      endDate: "2025-10-15",
      matchType: "limited over",
      totalPlayers: 15,
      ballType: "leather",
      pitchType: "turf",
      createdAt: "2023-04-12T00:00:00.000Z",
    },
    {
      id: "5",
      name: "Winter League 2025",
      logo: "/placeholder.svg",
      startDate: "2025-11-10",
      endDate: "2025-12-20",
      matchType: "limited over",
      totalPlayers: 11,
      ballType: "leather",
      pitchType: "matting",
      createdAt: "2023-05-20T00:00:00.000Z",
    },
  ]

  // Initialize with mock data
  useEffect(() => {
    const loadMockData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate API delay
      mockGetAll(mockTournaments)
    }

    loadMockData()
  }, [])

  const getTournament = async (id) => {
    return mockGetOne(id, mockTournaments)
  }

  const createTournament = async (data) => {
    return mockCreate(data)
  }

  const updateTournament = async (id, data) => {
    return mockUpdate(id, data, mockTournaments)
  }

  const deleteTournament = async (id) => {
    return mockRemove(id)
  }

  return {
    tournaments,
    isLoading,
    error,
    getTournament,
    createTournament,
    updateTournament,
    deleteTournament,
  }
}

