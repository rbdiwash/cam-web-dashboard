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
      description: "We are excited to announce our upcoming tournament starting next month!",
      date: "2025-03-01",
      writtenBy: "Admin",
      type: "post",
      image: "/placeholder.svg",
      createdAt: "2023-01-15T00:00:00.000Z",
    },
    {
      id: "2",
      title: "Team Selection Event",
      description: "Join us for the team selection event this weekend.",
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
      description: "We are pleased to announce our new partnership with XYZ Sports.",
      date: "2025-03-20",
      writtenBy: "Admin",
      type: "post",
      image: "/placeholder.svg",
      createdAt: "2023-03-05T00:00:00.000Z",
    },
  ]

  // Initialize with mock data
  useEffect(() => {
    mockGetAll(mockPosts)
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

