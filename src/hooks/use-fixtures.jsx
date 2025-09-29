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
  ]

  // Initialize with mock data
  useEffect(() => {
    mockGetAll(mockFixtures)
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

