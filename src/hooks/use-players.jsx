"use client"

import { useEffect } from "react"
import { useCrud } from "./use-crud"
import axios from "axios"
import { useToast } from "@/components/ui/use-toast"

export function usePlayers() {
  const { toast } = useToast()
  const { data: players, isLoading, error, setData, setIsLoading, setError } = useCrud("players")

  // Initialize players as an empty array if it's undefined
  useEffect(() => {
    if (!players) {
      setData([])
    }
  }, [players, setData])

  // Mock data for development
  const mockPlayers = [
    {
      id: "1",
      fullName: "Virat Kohli",
      email: "virat@example.com",
      profilePicture: "/placeholder.svg",
      gender: "male",
      phoneNumber: "+91 9876543210",
      dateOfBirth: "1988-11-05",
      nationality: "Indian",
      visaType: "N/A",
      identityVerified: true,
      paymentVerified: true,
      teamId: "1",
      createdAt: "2023-01-15T00:00:00.000Z",
    },
    {
      id: "2",
      fullName: "MS Dhoni",
      email: "dhoni@example.com",
      profilePicture: "/placeholder.svg",
      gender: "male",
      phoneNumber: "+91 9876543211",
      dateOfBirth: "1981-07-07",
      nationality: "Indian",
      visaType: "N/A",
      identityVerified: true,
      paymentVerified: true,
      teamId: "2",
      createdAt: "2023-02-10T00:00:00.000Z",
    },
    {
      id: "3",
      fullName: "Rohit Sharma",
      email: "rohit@example.com",
      profilePicture: "/placeholder.svg",
      gender: "male",
      phoneNumber: "+91 9876543212",
      dateOfBirth: "1987-04-30",
      nationality: "Indian",
      visaType: "N/A",
      identityVerified: false,
      paymentVerified: true,
      teamId: "3",
      createdAt: "2023-03-05T00:00:00.000Z",
    },
  ]

  const fetchPlayers = async () => {
    setIsLoading(true)
    try {
      const response = await axios.get("/api/players", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
        },
      })
      setData(response.data)
    } catch (error) {
      console.error("Error fetching players:", error)
      setError(error.message)
      toast({
        title: "Error",
        description: "Failed to fetch players. Using mock data instead.",
        variant: "destructive",
      })
      // Fall back to mock data
      setData(mockPlayers)
    } finally {
      setIsLoading(false)
    }
  }

  // Initialize with data
  useEffect(() => {
    fetchPlayers()
  }, [])

  const getPlayer = async (id) => {
    setIsLoading(true)
    try {
      const response = await axios.get(`/api/players/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
        },
      })
      return response.data
    } catch (error) {
      console.error("Error fetching player:", error)
      toast({
        title: "Error",
        description: "Failed to fetch player details. Using mock data instead.",
        variant: "destructive",
      })
      // Fall back to mock data
      return mockPlayers.find((player) => player.id === id)
    } finally {
      setIsLoading(false)
    }
  }

  const createPlayer = async (data) => {
    setIsLoading(true)
    try {
      const response = await axios.post("/api/players", data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
        },
      })
      setData((prev) => [...prev, response.data])
      toast({
        title: "Success",
        description: "Player created successfully",
      })
      return response.data
    } catch (error) {
      console.error("Error creating player:", error)
      toast({
        title: "Error",
        description: "Failed to create player",
        variant: "destructive",
      })
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const updatePlayer = async (id, data) => {
    setIsLoading(true)
    try {
      const response = await axios.put(`/api/players/${id}`, data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
        },
      })
      setData((prev) => prev.map((player) => (player.id === id ? response.data : player)))
      toast({
        title: "Success",
        description: "Player updated successfully",
      })
      return response.data
    } catch (error) {
      console.error("Error updating player:", error)
      toast({
        title: "Error",
        description: "Failed to update player",
        variant: "destructive",
      })
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const deletePlayer = async (id) => {
    setIsLoading(true)
    try {
      await axios.delete(`/api/players/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
        },
      })
      setData((prev) => prev.filter((player) => player.id !== id))
      toast({
        title: "Success",
        description: "Player deleted successfully",
      })
      return true
    } catch (error) {
      console.error("Error deleting player:", error)
      toast({
        title: "Error",
        description: "Failed to delete player",
        variant: "destructive",
      })
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const verifyPlayer = async (id, verificationData) => {
    setIsLoading(true)
    try {
      const response = await axios.put(`/api/players/${id}/verify`, verificationData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
        },
      })
      setData((prev) => prev.map((player) => (player.id === id ? response.data : player)))
      toast({
        title: "Success",
        description: "Player verification updated successfully",
      })
      return response.data
    } catch (error) {
      console.error("Error verifying player:", error)
      toast({
        title: "Error",
        description: "Failed to update player verification",
        variant: "destructive",
      })
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const transferPlayer = async (id, newTeamId) => {
    setIsLoading(true)
    try {
      const response = await axios.put(
        `/api/players/${id}/transfer`,
        { teamId: newTeamId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
          },
        },
      )
      setData((prev) => prev.map((player) => (player.id === id ? response.data : player)))
      toast({
        title: "Success",
        description: "Player transferred successfully",
      })
      return response.data
    } catch (error) {
      console.error("Error transferring player:", error)
      toast({
        title: "Error",
        description: "Failed to transfer player",
        variant: "destructive",
      })
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return {
    players,
    isLoading,
    error,
    getPlayer,
    createPlayer,
    updatePlayer,
    deletePlayer,
    verifyPlayer,
    transferPlayer,
    fetchPlayers,
  }
}

