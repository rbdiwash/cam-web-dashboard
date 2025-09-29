"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";

import { useSponsors } from "@/hooks/use-sponsors"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FormField } from "@/components/ui/form-field"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ImageUpload } from "@/components/ui/image-upload"

export function SponsorForm({ id }) {
  const router = useRouter()
  const { getSponsor, createSponsor, updateSponsor } = useSponsors()
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(!!id)

  const [formData, setFormData] = useState({
    name: "",
    website: "",
    logo: "",
  })

  useEffect(() => {
    const fetchSponsor = async () => {
      if (id) {
        try {
          const sponsor = await getSponsor(id)
          if (sponsor) {
            setFormData({
              name: sponsor.name,
              website: sponsor.website,
              logo: sponsor.logo || "",
            })
          }
        } catch (error) {
          console.error("Error fetching sponsor:", error)
        } finally {
          setIsFetching(false)
        }
      }
    }

    fetchSponsor()
  }, [id, getSponsor])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = (url) => {
    setFormData((prev) => ({ ...prev, logo: url }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (id) {
        await updateSponsor(id, formData)
      } else {
        await createSponsor(formData)
      }
      router.push("/dashboard/sponsors")
    } catch (error) {
      console.error("Error saving sponsor:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isFetching) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              label="Sponsor Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter sponsor name"
              required
            />

            <FormField
              label="Website"
              name="website"
              type="url"
              value={formData.website}
              onChange={handleChange}
              placeholder="https://example.com"
              required
            />

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Sponsor Logo
              </label>
              <ImageUpload value={formData.logo} onChange={handleImageUpload} placeholder="Upload sponsor logo" />
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/dashboard/sponsors")}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <LoadingSpinner className="mr-2 h-4 w-4" />
                  {id ? "Updating..." : "Creating..."}
                </>
              ) : id ? (
                "Update Sponsor"
              ) : (
                "Create Sponsor"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

