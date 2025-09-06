"use client"

import type React from "react"

import { useState, useCallback, type DragEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, X, ImageIcon, Loader2, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface UploadedImage {
  id: string
  url: string
  name: string
  size: number
  type: string
  uploadProgress: number
  status: "uploading" | "completed" | "error"
}

interface ImageUploadProps {
  maxFiles?: number
  maxSize?: number // in MB
  acceptedTypes?: string[]
  onImagesChange?: (images: UploadedImage[]) => void
  className?: string
  initialImages?: UploadedImage[]
}

export function ImageUpload({
  maxFiles = 5,
  maxSize = 5,
  acceptedTypes = ["image/jpeg", "image/png", "image/webp"],
  onImagesChange,
  className,
  initialImages = [],
}: ImageUploadProps) {
  const [images, setImages] = useState<UploadedImage[]>(initialImages)
  const [isDragOver, setIsDragOver] = useState(false)

  const generateMockUrl = (fileName: string) => {
    // Generate a mock URL that looks realistic
    const timestamp = Date.now()
    const randomId = Math.random().toString(36).substr(2, 9)
    return `/uploads/${timestamp}-${randomId}-${fileName.replace(/\s+/g, "-").toLowerCase()}`
  }

  const simulateUpload = async (file: File): Promise<UploadedImage> => {
    const imageId = Math.random().toString(36).substr(2, 9)
    const newImage: UploadedImage = {
      id: imageId,
      url: generateMockUrl(file.name),
      name: file.name,
      size: file.size,
      type: file.type,
      uploadProgress: 0,
      status: "uploading",
    }

    // Simulate upload progress
    return new Promise((resolve) => {
      const interval = setInterval(() => {
        setImages((prev) =>
          prev.map((img) =>
            img.id === imageId
              ? { ...img, uploadProgress: Math.min(img.uploadProgress + Math.random() * 30, 100) }
              : img,
          ),
        )
      }, 200)

      setTimeout(
        () => {
          clearInterval(interval)
          const completedImage = { ...newImage, uploadProgress: 100, status: "completed" as const }
          setImages((prev) => prev.map((img) => (img.id === imageId ? completedImage : img)))
          resolve(completedImage)
        },
        2000 + Math.random() * 2000,
      ) // 2-4 seconds
    })
  }

  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      const fileArray = Array.from(files)
      const validFiles = fileArray.filter((file) => {
        if (!acceptedTypes.includes(file.type)) {
          console.warn(`File ${file.name} is not an accepted image type`)
          return false
        }
        if (file.size > maxSize * 1024 * 1024) {
          console.warn(`File ${file.name} is too large`)
          return false
        }
        return true
      })

      if (images.length + validFiles.length > maxFiles) {
        console.warn(`Cannot upload more than ${maxFiles} files`)
        return
      }

      // Add files to state immediately with uploading status
      const newImages = validFiles.map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        url: "",
        name: file.name,
        size: file.size,
        type: file.type,
        uploadProgress: 0,
        status: "uploading" as const,
      }))

      setImages((prev) => [...prev, ...newImages])

      // Simulate uploads
      const uploadPromises = validFiles.map((file, index) => simulateUpload(file))
      await Promise.all(uploadPromises)

      // Notify parent component
      const updatedImages = [...images, ...newImages.map((img) => ({ ...img, status: "completed" as const }))]
      onImagesChange?.(updatedImages)
    },
    [images, maxFiles, maxSize, acceptedTypes, onImagesChange],
  )

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setIsDragOver(false)
      const files = e.dataTransfer.files
      handleFiles(files)
    },
    [handleFiles],
  )

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files) {
        handleFiles(files)
      }
    },
    [handleFiles],
  )

  const removeImage = useCallback(
    (id: string) => {
      const updatedImages = images.filter((img) => img.id !== id)
      setImages(updatedImages)
      onImagesChange?.(updatedImages)
    },
    [images, onImagesChange],
  )

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Upload Area */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 text-center transition-colors",
          isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50",
          images.length >= maxFiles && "opacity-50 pointer-events-none",
        )}
      >
        <input
          type="file"
          multiple
          accept={acceptedTypes.join(",")}
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={images.length >= maxFiles}
        />

        <div className="space-y-4">
          <div className="mx-auto w-12 h-12 bg-muted rounded-full flex items-center justify-center">
            <Upload className="h-6 w-6 text-muted-foreground" />
          </div>

          <div className="space-y-2">
            <p className="text-lg font-medium">{isDragOver ? "Drop images here" : "Upload saree images"}</p>
            <p className="text-sm text-muted-foreground">Drag and drop images here, or click to browse</p>
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <span>Max {maxFiles} files</span>
              <span>•</span>
              <span>Up to {maxSize}MB each</span>
              <span>•</span>
              <span>JPG, PNG, WebP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Image Previews */}
      <AnimatePresence>
        {images.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-medium">
                Uploaded Images ({images.length}/{maxFiles})
              </h4>
              {images.some((img) => img.status === "uploading") && (
                <Badge variant="secondary" className="animate-pulse">
                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  Uploading...
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {images.map((image) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="relative group bg-card border rounded-lg overflow-hidden"
                >
                  {/* Image Preview */}
                  <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                    {image.status === "completed" ? (
                      <div className="w-full h-full bg-gradient-to-br from-orange-100 to-pink-100 dark:from-orange-900/20 dark:to-pink-900/20 flex items-center justify-center">
                        <ImageIcon className="h-8 w-8 text-muted-foreground" />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center space-y-2">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                        <Progress value={image.uploadProgress} className="w-20" />
                      </div>
                    )}
                  </div>

                  {/* Image Info */}
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate flex-1">{image.name}</p>
                      <div className="flex items-center space-x-1">
                        {image.status === "completed" && <Check className="h-4 w-4 text-green-500" />}
                        {image.status === "error" && <AlertCircle className="h-4 w-4 text-red-500" />}
                        {image.status === "uploading" && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{formatFileSize(image.size)}</span>
                      <Badge variant="outline" className="text-xs">
                        {image.type.split("/")[1].toUpperCase()}
                      </Badge>
                    </div>

                    {image.status === "uploading" && <Progress value={image.uploadProgress} className="h-1" />}
                  </div>

                  {/* Remove Button */}
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeImage(image.id)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
