"use client"

import { useEffect } from "react"
import { useCrud } from "./use-crud"

export function useSponsors() {
  const {
    data: sponsors,
    isLoading,
    error,
    mockCreate,
    mockGetAll,
    mockGetOne,
    mockUpdate,
    mockRemove,
  } = useCrud("sponsors")

  // Mock data for development
  const mockSponsors = [
    {
      id: "1",
      name: "SportsTech",
      website: "https://sportstech.com",
      logo: "/placeholder.svg",
      createdAt: "2023-01-15T00:00:00.000Z",
    },
    {
      id: "2",
      name: "CricketGear",
      website: "https://cricketgear.com",
      logo: "/placeholder.svg",
      createdAt: "2023-02-10T00:00:00.000Z",
    },
    {
      id: "3",
      name: "AthleteZone",
      website: "https://athletezone.com",
      logo: "/placeholder.svg",
      createdAt: "2023-03-05T00:00:00.000Z",
    },
    {
      id: "4",
      name: "Global Sports",
      website: "https://globalsports.com",
      logo: "/placeholder.svg",
      createdAt: "2023-04-12T00:00:00.000Z",
    },
    {
      id: "5",
      name: "Cricket Pro",
      website: "https://cricketpro.com",
      logo: "/placeholder.svg",
      createdAt: "2023-05-20T00:00:00.000Z",
    },
  ]

  // Initialize with mock data
  useEffect(() => {
    const loadMockData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate API delay
      mockGetAll(mockSponsors)
    }

    loadMockData()
  }, [])

  const getSponsor = async (id) => {
    return mockGetOne(id, mockSponsors)
  }

  const createSponsor = async (data) => {
    return mockCreate(data)
  }

  const updateSponsor = async (id, data) => {
    return mockUpdate(id, data, mockSponsors)
  }

  const deleteSponsor = async (id) => {
    return mockRemove(id)
  }

  return {
    sponsors,
    isLoading,
    error,
    getSponsor,
    createSponsor,
    updateSponsor,
    deleteSponsor,
  }
}

