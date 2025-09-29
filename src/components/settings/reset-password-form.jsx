"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { FormField } from "@/components/ui/form-field"
import { LoadingSpinner, FullScreenLoader } from "@/components/ui/loading-spinner"
import axios from "axios"
import { useToast } from "@/components/ui/use-toast"

export function ResetPasswordForm() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Axios call to reset password
      const response = await axios.post(
        "/api/settings/reset-password",
        {
          email: formData.email,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("cricket_token")}`,
          },
        },
      )

      toast({
        title: "Password reset initiated",
        description: "A password reset link has been sent to the user's email",
      })

      // Reset form
      setFormData({
        email: "",
      })
    } catch (error) {
      console.error("Error resetting password:", error)
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to reset password",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return <FullScreenLoader />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reset Password</CardTitle>
        <CardDescription>Send a password reset link to a user</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <FormField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter user's email address"
            required
          />
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <LoadingSpinner className="mr-2 h-4 w-4" />
                Sending...
              </>
            ) : (
              "Send Reset Link"
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}

