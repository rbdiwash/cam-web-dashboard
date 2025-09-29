"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Upload, X, FileText } from "lucide-react"

export function FileUpload({ value, onChange, placeholder = "Upload file" }) {
  const [isUploading, setIsUploading] = useState(false)

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)

    try {
      // In a real app, you would upload to your server or a service like Cloudinary
      // For this demo, we'll simulate an upload with a timeout
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Simulate a URL return
      const fileUrl = URL.createObjectURL(file)
      onChange(fileUrl)
    } catch (error) {
      console.error("Error uploading file:", error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleRemove = () => {
    onChange("")
  }

  return (
    <div className="space-y-2">
      {value ? (
        <div className="flex items-center gap-2 p-2 border rounded-md">
          <FileText className="h-5 w-5 text-muted-foreground" />
          <span className="text-sm truncate flex-1">Document uploaded</span>
          <Button type="button" variant="ghost" size="sm" onClick={handleRemove} className="h-8 w-8 p-0">
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <Button type="button" variant="outline" className="relative" disabled={isUploading}>
            {isUploading ? <LoadingSpinner className="mr-2 h-4 w-4" /> : <Upload className="mr-2 h-4 w-4" />}
            {isUploading ? "Uploading..." : placeholder}
            <Input
              type="file"
              className="absolute inset-0 cursor-pointer opacity-0"
              onChange={handleUpload}
              disabled={isUploading}
            />
          </Button>
        </div>
      )}
    </div>
  )
}

