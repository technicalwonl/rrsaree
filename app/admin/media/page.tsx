"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Upload, Search, Grid3X3, List, MoreHorizontal, Download, Trash2, Eye } from "lucide-react"
import { ProtectedRoute } from "@/components/admin/protected-route"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { AnimatedButton } from "@/components/ui/animated-button"
import { ImageUpload } from "@/components/ui/image-upload"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/components/ui/toast"
import { formatDate } from "@/lib/utils"

// Mock media files
const mockMediaFiles = [
  {
    id: "1",
    name: "royal-banarasi-silk-saree.jpg",
    url: "/royal-banarasi-silk-saree-with-golden-zari-work.jpg",
    size: 2048576,
    type: "image/jpeg",
    uploadedAt: new Date("2024-01-15"),
    usedIn: ["Royal Banarasi Silk Saree"],
  },
  {
    id: "2",
    name: "cotton-handloom-saree.jpg",
    url: "/elegant-cotton-handloom-saree-with-block-prints.jpg",
    size: 1536000,
    type: "image/jpeg",
    uploadedAt: new Date("2024-01-14"),
    usedIn: ["Elegant Cotton Handloom Saree"],
  },
  {
    id: "3",
    name: "designer-georgette-saree.jpg",
    url: "/contemporary-designer-georgette-saree-with-digital.jpg",
    size: 1843200,
    type: "image/jpeg",
    uploadedAt: new Date("2024-01-13"),
    usedIn: ["Contemporary Designer Georgette Saree"],
  },
  {
    id: "4",
    name: "bridal-lehenga-saree.jpg",
    url: "/bridal-heavy-work-lehenga-saree-with-embroidery.jpg",
    size: 2560000,
    type: "image/jpeg",
    uploadedAt: new Date("2024-01-12"),
    usedIn: ["Bridal Heavy Work Lehenga Saree"],
  },
]

export default function AdminMediaPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [mediaFiles, setMediaFiles] = useState(mockMediaFiles)
  const [showUpload, setShowUpload] = useState(false)
  const { addToast } = useToast()

  const filteredFiles = mediaFiles.filter((file) => file.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const handleNewUploads = (images: any[]) => {
    const newFiles = images.map((img) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: img.name,
      url: img.url,
      size: img.size,
      type: img.type,
      uploadedAt: new Date(),
      usedIn: [],
    }))
    setMediaFiles((prev) => [...newFiles, ...prev])
    addToast({
      title: "Upload Complete",
      description: `${images.length} image(s) uploaded successfully`,
      type: "success",
    })
  }

  const handleDelete = (id: string) => {
    setMediaFiles((prev) => prev.filter((file) => file.id !== id))
    addToast({
      title: "File Deleted",
      description: "Media file has been deleted successfully",
      type: "success",
    })
  }

  const totalSize = mediaFiles.reduce((acc, file) => acc + file.size, 0)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <AdminSidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(!isSidebarOpen)} />

        <div className="lg:pl-70">
          <AdminHeader onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} isMobileMenuOpen={isSidebarOpen} />

          <main className="p-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold">Media Library</h1>
                <p className="text-muted-foreground">Manage your store's images and media files</p>
              </div>
              <div className="flex items-center gap-2">
                <AnimatedButton onClick={() => setShowUpload(!showUpload)}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Images
                </AnimatedButton>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{mediaFiles.length}</div>
                  <p className="text-xs text-muted-foreground">Total Files</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{formatFileSize(totalSize)}</div>
                  <p className="text-xs text-muted-foreground">Total Size</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{mediaFiles.filter((f) => f.usedIn.length > 0).length}</div>
                  <p className="text-xs text-muted-foreground">In Use</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{mediaFiles.filter((f) => f.usedIn.length === 0).length}</div>
                  <p className="text-xs text-muted-foreground">Unused</p>
                </CardContent>
              </Card>
            </div>

            {/* Upload Section */}
            {showUpload && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Upload New Images</CardTitle>
                    <CardDescription>Add new images to your media library</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ImageUpload
                      maxFiles={10}
                      maxSize={10}
                      onImagesChange={handleNewUploads}
                      acceptedTypes={["image/jpeg", "image/png", "image/webp"]}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Filters and View Controls */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Search media files..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Media Files */}
            <Card>
              <CardHeader>
                <CardTitle>Media Files ({filteredFiles.length})</CardTitle>
                <CardDescription>All uploaded images and media files</CardDescription>
              </CardHeader>
              <CardContent>
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredFiles.map((file) => (
                      <motion.div
                        key={file.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="group relative bg-card border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                      >
                        <div className="aspect-square bg-muted flex items-center justify-center">
                          <img
                            src={file.url || "/placeholder.svg"}
                            alt={file.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="p-3 space-y-2">
                          <p className="text-sm font-medium truncate">{file.name}</p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{formatFileSize(file.size)}</span>
                            <Badge variant="outline" className="text-xs">
                              {file.type.split("/")[1].toUpperCase()}
                            </Badge>
                          </div>
                          {file.usedIn.length > 0 && (
                            <Badge variant="secondary" className="text-xs">
                              Used in {file.usedIn.length} product(s)
                            </Badge>
                          )}
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 hover:bg-white"
                            >
                              <MoreHorizontal className="h-3 w-3" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(file.id)}>
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center overflow-hidden">
                            <img
                              src={file.url || "/placeholder.svg"}
                              alt={file.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium">{file.name}</p>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <span>{formatFileSize(file.size)}</span>
                              <span>•</span>
                              <span>{formatDate(file.uploadedAt)}</span>
                              {file.usedIn.length > 0 && (
                                <>
                                  <span>•</span>
                                  <Badge variant="secondary" className="text-xs">
                                    Used in {file.usedIn.length} product(s)
                                  </Badge>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(file.id)}>
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
