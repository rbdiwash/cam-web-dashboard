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
  ]

  // Initialize with mock data
  useEffect(() => {
    mockGetAll(mockPolls)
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

