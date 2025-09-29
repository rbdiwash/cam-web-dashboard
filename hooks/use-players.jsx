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

  // Update the mock data to include more fields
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
      identityDocument: "/placeholder.svg",
      paymentDocument: "/placeholder.svg",
      createdAt: "2023-01-15T00:00:00.000Z",
      battingStyle: "Right Handed",
      bowlingStyle: "Right-arm medium",
      role: "Batsman",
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
      identityDocument: "/placeholder.svg",
      paymentDocument: "/placeholder.svg",
      createdAt: "2023-02-10T00:00:00.000Z",
      battingStyle: "Right Handed",
      bowlingStyle: "Right-arm medium",
      role: "Wicket-keeper",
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
      identityDocument: "/placeholder.svg",
      paymentDocument: "/placeholder.svg",
      createdAt: "2023-03-05T00:00:00.000Z",
      battingStyle: "Right Handed",
      bowlingStyle: "Right-arm off break",
      role: "Batsman",
    },
    {
      id: "4",
      fullName: "Jasprit Bumrah",
      email: "bumrah@example.com",
      profilePicture: "/placeholder.svg",
      gender: "male",
      phoneNumber: "+91 9876543213",
      dateOfBirth: "1993-12-06",
      nationality: "Indian",
      visaType: "N/A",
      identityVerified: true,
      paymentVerified: false,
      teamId: "1",
      identityDocument: "/placeholder.svg",
      paymentDocument: "",
      createdAt: "2023-04-12T00:00:00.000Z",
      battingStyle: "Right Handed",
      bowlingStyle: "Right-arm fast",
      role: "Bowler",
    },
    {
      id: "5",
      fullName: "Ravindra Jadeja",
      email: "jadeja@example.com",
      profilePicture: "/placeholder.svg",
      gender: "male",
      phoneNumber: "+91 9876543214",
      dateOfBirth: "1988-12-06",
      nationality: "Indian",
      visaType: "N/A",
      identityVerified: false,
      paymentVerified: false,
      teamId: "2",
      identityDocument: "",
      paymentDocument: "",
      createdAt: "2023-05-20T00:00:00.000Z",
      battingStyle: "Left Handed",
      bowlingStyle: "Left-arm orthodox",
      role: "All-rounder",
    },
  ]

  // Update the fetchPlayers function to always use mock data
  const fetchPlayers = async () => {
    setIsLoading(true)
    try {
      // For now, always use mock data instead of making API calls
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate API delay
      setData(mockPlayers)
    } catch (error) {
      console.error("Error fetching players:", error)
      setError(error.message)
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

  // Update the getPlayer function to always use mock data
  const getPlayer = async (id) => {
    setIsLoading(true)
    try {
      // For now, always use mock data instead of making API calls
      await new Promise((resolve) => setTimeout(resolve, 300)) // Simulate API delay
      const player = mockPlayers.find((player) => player.id === id)
      return player || mockPlayers[0] // Return first mock player if ID not found
    } catch (error) {
      console.error("Error fetching player:", error)
      // Fall back to mock data
      return mockPlayers.find((player) => player.id === id) || mockPlayers[0]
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

