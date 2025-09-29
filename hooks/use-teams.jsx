"use client"

import { useEffect } from "react"
import { useCrud } from "./use-crud"
import axios from "axios"
import { useToast } from "@/components/ui/use-toast"

export function useTeams() {
  const { toast } = useToast()
  const { data: teams, isLoading, error, setData, setIsLoading, setError } = useCrud("teams")

  // Initialize teams as an empty array if it's undefined
  useEffect(() => {
    if (!teams) {
      setData([])
    }
  }, [teams, setData])

  // Mock data for development
  const mockTeams = [
    {
      id: "1",
      name: "Royal Challengers",
      abbreviation: "RCB",
      logo: "/placeholder.svg",
      playerCount: 18,
      createdAt: "2023-01-15T00:00:00.000Z",
    },
    {
      id: "2",
      name: "Super Kings",
      abbreviation: "CSK",
      logo: "/placeholder.svg",
      playerCount: 20,
      createdAt: "2023-02-10T00:00:00.000Z",
    },
    {
      id: "3",
      name: "Knight Riders",
      abbreviation: "KKR",
      logo: "/placeholder.svg",
      playerCount: 19,
      createdAt: "2023-03-05T00:00:00.000Z",
    },
    {
      id: "4",
      name: "Mumbai Indians",
      abbreviation: "MI",
      logo: "/placeholder.svg",
      playerCount: 21,
      createdAt: "2023-04-12T00:00:00.000Z",
    },
    {
      id: "5",
      name: "Delhi Capitals",
      abbreviation: "DC",
      logo: "/placeholder.svg",
      playerCount: 17,
      createdAt: "2023-05-20T00:00:00.000Z",
    },
  ]

  const fetchTeams = async () => {
    setIsLoading(true)
    try {
      // For now, always use mock data instead of making API calls
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate API delay
      setData(mockTeams)
    } catch (error) {
      console.error("Error fetching teams:", error)
      setError(error.message)
      // Fall back to mock data
      setData(mockTeams)
    } finally {
      setIsLoading(false)
    }
  }

  // Initialize with data
  useEffect(() => {
    fetchTeams()
  }, [])

  const getTeam = async (id) => {
    setIsLoading(true)
    try {
      // For now, always use mock data instead of making API calls
      await new Promise((resolve) => setTimeout(resolve, 300)) // Simulate API delay
      const team = mockTeams.find((team) => team.id === id)
      return team || mockTeams[0] // Return first mock team if ID not found
    } catch (error) {
      console.error("Error fetching team:", error)
      // Fall back to mock data
      return mockTeams.find((team) => team.id === id) || mockTeams[0]
    } finally {
      setIsLoading(false)
    }
  }

  const createTeam = async (data) => {
    setIsLoading(true)
    try {
      const response = await axios.post("/api/teams", data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
        },
      })
      setData((prev) => (Array.isArray(prev) ? [...prev, response.data] : [response.data]))
      toast({
        title: "Success",
        description: "Team created successfully",
      })
      return response.data
    } catch (error) {
      console.error("Error creating team:", error)
      toast({
        title: "Error",
        description: "Failed to create team",
        variant: "destructive",
      })
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const updateTeam = async (id, data) => {
    setIsLoading(true)
    try {
      const response = await axios.put(`/api/teams/${id}`, data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
        },
      })
      setData((prev) => {
        if (!Array.isArray(prev)) return [response.data]
        return prev.map((team) => (team.id === id ? response.data : team))
      })
      toast({
        title: "Success",
        description: "Team updated successfully",
      })
      return response.data
    } catch (error) {
      console.error("Error updating team:", error)
      toast({
        title: "Error",
        description: "Failed to update team",
        variant: "destructive",
      })
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const deleteTeam = async (id) => {
    setIsLoading(true)
    try {
      await axios.delete(`/api/teams/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
        },
      })
      setData((prev) => {
        if (!Array.isArray(prev)) return []
        return prev.filter((team) => team.id !== id)
      })
      toast({
        title: "Success",
        description: "Team deleted successfully",
      })
      return true
    } catch (error) {
      console.error("Error deleting team:", error)
      toast({
        title: "Error",
        description: "Failed to delete team",
        variant: "destructive",
      })
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return {
    teams,
    isLoading,
    error,
    getTeam,
    createTeam,
    updateTeam,
    deleteTeam,
    fetchTeams,
  }
}

