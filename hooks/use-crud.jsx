"use client"

import { useState, useCallback } from "react"
import axios from "axios"

// Create a custom hook for CRUD operations
export function useCrud(endpoint) {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // Configure axios instance
  const api = axios.create({
    baseURL: "/api",
    headers: {
      "Content-Type": "application/json",
    },
  })

  // Add auth token to requests
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("cricket_token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  // Create operation
  const create = useCallback(
    async (item) => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await api.post(`/${endpoint}`, item)
        setData((prev) => [...prev, response.data])
        return response.data
      } catch (err) {
        setError(err.response?.data?.message || "An error occurred while creating the item")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [endpoint],
  )

  // Read all operation
  const getAll = useCallback(
    async (params = {}) => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await api.get(`/${endpoint}`, { params })
        setData(response.data)
        return response.data
      } catch (err) {
        setError(err.response?.data?.message || "An error occurred while fetching data")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [endpoint],
  )

  // Read one operation
  const getOne = useCallback(
    async (id) => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await api.get(`/${endpoint}/${id}`)
        return response.data
      } catch (err) {
        setError(err.response?.data?.message || "An error occurred while fetching the item")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [endpoint],
  )

  // Update operation
  const update = useCallback(
    async (id, item) => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await api.put(`/${endpoint}/${id}`, item)
        setData((prev) => prev.map((i) => (i.id === id ? response.data : i)))
        return response.data
      } catch (err) {
        setError(err.response?.data?.message || "An error occurred while updating the item")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [endpoint],
  )

  // Delete operation
  const remove = useCallback(
    async (id) => {
      setIsLoading(true)
      setError(null)
      try {
        await api.delete(`/${endpoint}/${id}`)
        setData((prev) => prev.filter((i) => i.id !== id))
        return true
      } catch (err) {
        setError(err.response?.data?.message || "An error occurred while deleting the item")
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [endpoint],
  )

  // Mock data operations for development
  const mockCreate = useCallback(async (item) => {
    setIsLoading(true)
    setError(null)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800))
      const newItem = {
        id: Date.now().toString(),
        ...item,
        createdAt: new Date().toISOString(),
      }
      setData((prev) => [...prev, newItem])
      return newItem
    } catch (err) {
      setError("An error occurred while creating the item")
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const mockGetAll = useCallback(async (mockData = []) => {
    setIsLoading(true)
    setError(null)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800))
      setData(mockData)
      return mockData
    } catch (err) {
      setError("An error occurred while fetching data")
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const mockGetOne = useCallback(async (id, mockData = []) => {
    setIsLoading(true)
    setError(null)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500))
      const item = mockData.find((item) => item.id === id)
      return item
    } catch (err) {
      setError("An error occurred while fetching the item")
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const mockUpdate = useCallback(async (id, item, mockData = []) => {
    setIsLoading(true)
    setError(null)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800))
      const updatedItem = {
        ...mockData.find((i) => i.id === id),
        ...item,
        updatedAt: new Date().toISOString(),
      }
      setData((prev) => prev.map((i) => (i.id === id ? updatedItem : i)))
      return updatedItem
    } catch (err) {
      setError("An error occurred while updating the item")
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const mockRemove = useCallback(async (id) => {
    setIsLoading(true)
    setError(null)
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800))
      setData((prev) => prev.filter((i) => i.id !== id))
      return true
    } catch (err) {
      setError("An error occurred while deleting the item")
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  return {
    data,
    isLoading,
    error,
    create,
    getAll,
    getOne,
    update,
    remove,
    // Mock operations for development
    mockCreate,
    mockGetAll,
    mockGetOne,
    mockUpdate,
    mockRemove,
    // Reset state
    setData,
    setIsLoading,
    setError,
  }
}

