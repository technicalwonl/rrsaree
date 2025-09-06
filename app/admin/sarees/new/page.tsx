"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { ProtectedRoute } from "@/components/admin/protected-route"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { AnimatedButton } from "@/components/ui/animated-button"
import { ImageUpload } from "@/components/ui/image-upload"
import { useToast } from "@/components/ui/toast"
import { categories } from "@/lib/data"
import Link from "next/link"

const fabrics = ["Silk", "Cotton", "Georgette", "Chiffon", "Net", "Kanjivaram Silk", "Banarasi Silk", "Linen"]
const colors = [
  "Red",
  "Blue",
  "Green",
  "Yellow",
  "Pink",
  "Purple",
  "Orange",
  "Black",
  "White",
  "Maroon",
  "Navy",
  "Gold",
]
const occasions = [
  "Wedding",
  "Party",
  "Festival",
  "Daily Wear",
  "Office",
  "Casual",
  "Religious",
  "Reception",
  "Engagement",
]

export default function NewSareePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    originalPrice: "",
    categoryId: "",
    fabric: "",
    color: "",
    pattern: "",
    stockCount: "",
    inStock: true,
    featured: false,
  })
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([])
  const [uploadedImages, setUploadedImages] = useState<any[]>([])
  const { addToast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.name || !formData.description || !formData.price || !formData.categoryId) {
      addToast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        type: "error",
      })
      return
    }

    if (uploadedImages.length === 0) {
      addToast({
        title: "Images Required",
        description: "Please upload at least one image of the saree",
        type: "error",
      })
      return
    }

    // Handle form submission
    console.log("Form submitted:", {
      ...formData,
      occasions: selectedOccasions,
      images: uploadedImages.map((img) => img.url),
    })

    addToast({
      title: "Success!",
      description: "Saree has been created successfully",
      type: "success",
    })

    // Reset form
    setFormData({
      name: "",
      description: "",
      price: "",
      originalPrice: "",
      categoryId: "",
      fabric: "",
      color: "",
      pattern: "",
      stockCount: "",
      inStock: true,
      featured: false,
    })
    setSelectedOccasions([])
    setUploadedImages([])
  }

  const handleOccasionToggle = (occasion: string) => {
    setSelectedOccasions((prev) => (prev.includes(occasion) ? prev.filter((o) => o !== occasion) : [...prev, occasion]))
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <AdminSidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(!isSidebarOpen)} />

        <div className="lg:pl-70">
          <AdminHeader onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} isMobileMenuOpen={isSidebarOpen} />

          <main className="p-6">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <Button variant="outline" size="icon" asChild>
                <Link href="/admin/sarees">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
              <div>
                <h1 className="text-3xl font-bold">Add New Saree</h1>
                <p className="text-muted-foreground">Create a new saree listing for your store</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Details */}
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Basic Information</CardTitle>
                      <CardDescription>Essential details about the saree</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Saree Name *</Label>
                        <Input
                          id="name"
                          placeholder="e.g., Royal Banarasi Silk Saree"
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Description *</Label>
                        <Textarea
                          id="description"
                          placeholder="Detailed description of the saree..."
                          rows={4}
                          value={formData.description}
                          onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="price">Price (₹) *</Label>
                          <Input
                            id="price"
                            type="number"
                            placeholder="15999"
                            value={formData.price}
                            onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="originalPrice">Original Price (₹)</Label>
                          <Input
                            id="originalPrice"
                            type="number"
                            placeholder="19999"
                            value={formData.originalPrice}
                            onChange={(e) => setFormData((prev) => ({ ...prev, originalPrice: e.target.value }))}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Product Details</CardTitle>
                      <CardDescription>Specific attributes of the saree</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="category">Category *</Label>
                          <Select
                            value={formData.categoryId}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, categoryId: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map((category) => (
                                <SelectItem key={category.id} value={category.id}>
                                  {category.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="fabric">Fabric *</Label>
                          <Select
                            value={formData.fabric}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, fabric: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select fabric" />
                            </SelectTrigger>
                            <SelectContent>
                              {fabrics.map((fabric) => (
                                <SelectItem key={fabric} value={fabric}>
                                  {fabric}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="color">Color *</Label>
                          <Select
                            value={formData.color}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, color: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select color" />
                            </SelectTrigger>
                            <SelectContent>
                              {colors.map((color) => (
                                <SelectItem key={color} value={color}>
                                  {color}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="pattern">Pattern</Label>
                          <Input
                            id="pattern"
                            placeholder="e.g., Traditional Zari, Block Print"
                            value={formData.pattern}
                            onChange={(e) => setFormData((prev) => ({ ...prev, pattern: e.target.value }))}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Occasions</Label>
                        <div className="flex flex-wrap gap-2">
                          {occasions.map((occasion) => (
                            <Badge
                              key={occasion}
                              variant={selectedOccasions.includes(occasion) ? "default" : "outline"}
                              className="cursor-pointer"
                              onClick={() => handleOccasionToggle(occasion)}
                            >
                              {occasion}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Images *</CardTitle>
                      <CardDescription>Upload high-quality images of the saree</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ImageUpload
                        maxFiles={5}
                        maxSize={5}
                        onImagesChange={setUploadedImages}
                        acceptedTypes={["image/jpeg", "image/png", "image/webp"]}
                      />
                    </CardContent>
                  </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Inventory</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="stockCount">Stock Count *</Label>
                        <Input
                          id="stockCount"
                          type="number"
                          placeholder="10"
                          value={formData.stockCount}
                          onChange={(e) => setFormData((prev) => ({ ...prev, stockCount: e.target.value }))}
                          required
                        />
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="inStock"
                          checked={formData.inStock}
                          onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, inStock: !!checked }))}
                        />
                        <Label htmlFor="inStock">In Stock</Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="featured"
                          checked={formData.featured}
                          onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, featured: !!checked }))}
                        />
                        <Label htmlFor="featured">Featured Product</Label>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <AnimatedButton type="submit" className="w-full">
                        Create Saree
                      </AnimatedButton>
                      <Button type="button" variant="outline" className="w-full bg-transparent" asChild>
                        <Link href="/admin/sarees">Cancel</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </form>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
