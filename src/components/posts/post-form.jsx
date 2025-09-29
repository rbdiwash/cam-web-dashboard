"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";

import { usePosts } from "@/hooks/use-posts"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FormField } from "@/components/ui/form-field"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { ImageUpload } from "@/components/ui/image-upload"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function PostForm({ id }) {
  const router = useRouter()
  const { getPost, createPost, updatePost } = usePosts()
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(!!id)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    writtenBy: "Admin",
    type: "post",
    image: "",
    going: 0,
  })

  useEffect(() => {
    const fetchPost = async () => {
      if (id) {
        try {
          const post = await getPost(id)
          if (post) {
            setFormData({
              title: post.title,
              description: post.description,
              date: post.date,
              writtenBy: post.writtenBy,
              type: post.type,
              image: post.image || "",
              going: post.going || 0,
            })
          }
        } catch (error) {
          console.error("Error fetching post:", error)
        } finally {
          setIsFetching(false)
        }
      }
    }

    fetchPost()
  }, [id, getPost])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = (url) => {
    setFormData((prev) => ({ ...prev, image: url }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (id) {
        await updatePost(id, formData)
      } else {
        await createPost(formData)
      }
      router.push("/dashboard/posts")
    } catch (error) {
      console.error("Error saving post:", error)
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
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter post title"
              required
              className="md:col-span-2"
            />

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter post description"
                required
                className="min-h-32"
              />
            </div>

            <div className="space-y-2">
              <Label>Post Type</Label>
              <RadioGroup
                value={formData.type}
                onValueChange={(value) => handleSelectChange("type", value)}
                className="flex flex-col space-y-1"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="post" id="post" />
                  <Label htmlFor="post">Post</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="event" id="event" />
                  <Label htmlFor="event">Event</Label>
                </div>
              </RadioGroup>
            </div>

            <FormField label="Date" name="date" type="date" value={formData.date} onChange={handleChange} required />

            <FormField
              label="Written By"
              name="writtenBy"
              value={formData.writtenBy}
              onChange={handleChange}
              placeholder="Enter author name"
              required
            />

            {formData.type === "event" && (
              <FormField
                label="Going Count"
                name="going"
                type="number"
                min="0"
                value={formData.going}
                onChange={handleChange}
                placeholder="Number of people going"
              />
            )}

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Image
              </label>
              <ImageUpload value={formData.image} onChange={handleImageUpload} placeholder="Upload post image" />
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/dashboard/posts")}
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
                "Update Post"
              ) : (
                "Create Post"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

