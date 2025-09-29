"use client"

import { useEffect } from "react"
import { useCrud } from "./use-crud"

export function useVoting() {
  const { data: polls, isLoading, error, mockCreate, mockGetAll, mockGetOne, mockUpdate, mockRemove } = useCrud("polls")

  // Mock data for development
  const mockPolls = [
    {
      id: "1",
      title: "Player of the Month",
      description: "Vote for the best player of the month",
      startDate: "2025-03-01",
      endDate: "2025-03-15",
      nominees: ["1", "2", "3"], // Player IDs
      votes: {
        1: 24,
        2: 18,
        3: 32,
      },
      createdAt: "2023-01-15T00:00:00.000Z",
    },
    {
      id: "2",
      title: "Best Team",
      description: "Vote for the best team of the season",
      startDate: "2025-03-20",
      endDate: "2025-04-05",
      nominees: ["1", "2", "3"], // Team IDs
      votes: {
        1: 45,
        2: 38,
        3: 27,
      },
      createdAt: "2023-02-10T00:00:00.000Z",
    },
    {
      id: "3",
      title: "Best Bowler",
      description: "Vote for the best bowler of the tournament",
      startDate: "2025-04-10",
      endDate: "2025-04-25",
      nominees: ["4", "5"], // Player IDs
      votes: {
        4: 56,
        5: 42,
      },
      createdAt: "2023-03-05T00:00:00.000Z",
    },
    {
      id: "4",
      title: "Best Batsman",
      description: "Vote for the best batsman of the tournament",
      startDate: "2025-05-01",
      endDate: "2025-05-15",
      nominees: ["1", "2", "3"], // Player IDs
      votes: {
        1: 67,
        2: 54,
        3: 48,
      },
      createdAt: "2023-04-12T00:00:00.000Z",
    },
    {
      id: "5",
      title: "Most Promising Team",
      description: "Vote for the most promising team for next season",
      startDate: "2025-05-20",
      endDate: "2025-06-05",
      nominees: ["3", "4", "5"], // Team IDs
      votes: {
        3: 35,
        4: 42,
        5: 28,
      },
      createdAt: "2023-05-20T00:00:00.000Z",
    },
  ]

  // Initialize with mock data
  useEffect(() => {
    const loadMockData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate API delay
      mockGetAll(mockPolls)
    }

    loadMockData()
  }, [])

  const getPoll = async (id) => {
    return mockGetOne(id, mockPolls)
  }

  const createPoll = async (data) => {
    return mockCreate({
      ...data,
      votes: data.nominees.reduce((acc, id) => {
        acc[id] = 0
        return acc
      }, {}),
    })
  }

  const updatePoll = async (id, data) => {
    return mockUpdate(id, data, mockPolls)
  }

  const deletePoll = async (id) => {
    return mockRemove(id)
  }

  const vote = async (pollId, nomineeId, userId) => {
    const poll = await getPoll(pollId)
    if (!poll) {
      throw new Error("Poll not found")
    }

    if (!poll.nominees.includes(nomineeId)) {
      throw new Error("Invalid nominee")
    }

    const votes = { ...poll.votes }
    votes[nomineeId] = (votes[nomineeId] || 0) + 1

    return mockUpdate(pollId, { votes }, mockPolls)
  }

  return {
    polls,
    isLoading,
    error,
    getPoll,
    createPoll,
    updatePoll,
    deletePoll,
    vote,
  }
}

