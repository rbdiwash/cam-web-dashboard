"use client"

import { useEffect } from "react"
import { useCrud } from "./use-crud"

export function usePosts() {
  const { data: posts, isLoading, error, mockCreate, mockGetAll, mockGetOne, mockUpdate, mockRemove } = useCrud("posts")

  // Mock data for development
  const mockPosts = [
    {
      id: "1",
      title: "Tournament Announcement",
      description:
        "We are excited to announce our upcoming tournament starting next month! All teams are invited to participate in this exciting event.",
      date: "2025-03-01",
      writtenBy: "Admin",
      type: "post",
      image: "/placeholder.svg",
      createdAt: "2023-01-15T00:00:00.000Z",
    },
    {
      id: "2",
      title: "Team Selection Event",
      description:
        "Join us for the team selection event this weekend. All registered players must attend for the selection process.",
      date: "2025-03-15",
      writtenBy: "Admin",
      type: "event",
      going: 24,
      image: "/placeholder.svg",
      createdAt: "2023-02-10T00:00:00.000Z",
    },
    {
      id: "3",
      title: "New Sponsorship",
      description:
        "We are pleased to announce our new partnership with XYZ Sports. This collaboration will bring new opportunities for our league.",
      date: "2025-03-20",
      writtenBy: "Admin",
      type: "post",
      image: "/placeholder.svg",
      createdAt: "2023-03-05T00:00:00.000Z",
    },
    {
      id: "4",
      title: "Annual Cricket Awards",
      description:
        "The annual cricket awards ceremony will be held next month to recognize outstanding performances throughout the season.",
      date: "2025-04-10",
      writtenBy: "Admin",
      type: "event",
      going: 56,
      image: "/placeholder.svg",
      createdAt: "2023-04-12T00:00:00.000Z",
    },
    {
      id: "5",
      title: "Training Camp Announcement",
      description:
        "A special training camp will be organized for all registered players to enhance their skills before the tournament.",
      date: "2025-04-25",
      writtenBy: "Admin",
      type: "post",
      image: "/placeholder.svg",
      createdAt: "2023-05-20T00:00:00.000Z",
    },
  ]

  // Initialize with mock data
  useEffect(() => {
    const loadMockData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate API delay
      mockGetAll(mockPosts)
    }

    loadMockData()
  }, [])

  const getPost = async (id) => {
    return mockGetOne(id, mockPosts)
  }

  const createPost = async (data) => {
    return mockCreate(data)
  }

  const updatePost = async (id, data) => {
    return mockUpdate(id, data, mockPosts)
  }

  const deletePost = async (id) => {
    return mockRemove(id)
  }

  const markGoing = async (id, userId) => {
    const post = await getPost(id)
    if (post.type !== "event") {
      throw new Error("This post is not an event")
    }

    const going = post.going || 0
    return mockUpdate(id, { going: going + 1 }, mockPosts)
  }

  return {
    posts,
    isLoading,
    error,
    getPost,
    createPost,
    updatePost,
    deletePost,
    markGoing,
  }
}

