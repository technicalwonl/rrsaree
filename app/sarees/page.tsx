"use client"

import { useState, useMemo, useEffect } from "react"
import { motion } from "framer-motion"
import { SlidersHorizontal } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { SareeCard } from "@/components/saree/saree-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { sarees, categories } from "@/lib/data"
import { formatPrice } from "@/lib/utils"

export default function SareesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 60000])
  const [sortBy, setSortBy] = useState("featured")
  const [showFilters, setShowFilters] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const fabrics = [...new Set(sarees.map((saree) => saree.fabric))]
  const colors = [...new Set(sarees.map((saree) => saree.color))]

  const filteredSarees = useMemo(() => {
    const filtered = sarees.filter((saree) => {
      const matchesSearch =
        saree.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        saree.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(saree.category.id)
      const matchesFabric = selectedFabrics.length === 0 || selectedFabrics.includes(saree.fabric)
      const matchesColor = selectedColors.length === 0 || selectedColors.includes(saree.color)
      const matchesPrice = saree.price >= priceRange[0] && saree.price <= priceRange[1]

      return matchesSearch && matchesCategory && matchesFabric && matchesColor && matchesPrice
    })

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "newest":
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case "featured":
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
        break
    }

    return filtered
  }, [searchQuery, selectedCategories, selectedFabrics, selectedColors, priceRange, sortBy])

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedFabrics([])
    setSelectedColors([])
    setPriceRange([0, 60000])
    setSearchQuery("")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">All Sarees</h1>
            <p className="text-muted-foreground">
              Showing {filteredSarees.length} of {sarees.length} sarees
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Input
                placeholder="Search sarees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64"
              />
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <motion.div
            initial={false}
            animate={{ width: showFilters || (isClient && window.innerWidth >= 1024) ? 280 : 0 }}
            className="overflow-hidden lg:block"
          >
            <div className="w-70 space-y-6 pr-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Filters</h3>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear All
                </Button>
              </div>

              {/* Active Filters */}
              {(selectedCategories.length > 0 || selectedFabrics.length > 0 || selectedColors.length > 0) && (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Active Filters:</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedCategories.map((categoryId) => {
                      const category = categories.find((c) => c.id === categoryId)
                      return (
                        <Badge key={categoryId} variant="secondary" className="text-xs">
                          {category?.name}
                        </Badge>
                      )
                    })}
                    {selectedFabrics.map((fabric) => (
                      <Badge key={fabric} variant="secondary" className="text-xs">
                        {fabric}
                      </Badge>
                    ))}
                    {selectedColors.map((color) => (
                      <Badge key={color} variant="secondary" className="text-xs">
                        {color}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Range */}
              <div className="space-y-3">
                <h4 className="font-medium">Price Range</h4>
                <div className="px-2">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={60000}
                    min={0}
                    step={1000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>{formatPrice(priceRange[0])}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <h4 className="font-medium">Categories</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={category.id}
                        checked={selectedCategories.includes(category.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedCategories([...selectedCategories, category.id])
                          } else {
                            setSelectedCategories(selectedCategories.filter((id) => id !== category.id))
                          }
                        }}
                      />
                      <Label htmlFor={category.id} className="text-sm">
                        {category.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fabrics */}
              <div className="space-y-3">
                <h4 className="font-medium">Fabric</h4>
                <div className="space-y-2">
                  {fabrics.map((fabric) => (
                    <div key={fabric} className="flex items-center space-x-2">
                      <Checkbox
                        id={fabric}
                        checked={selectedFabrics.includes(fabric)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedFabrics([...selectedFabrics, fabric])
                          } else {
                            setSelectedFabrics(selectedFabrics.filter((f) => f !== fabric))
                          }
                        }}
                      />
                      <Label htmlFor={fabric} className="text-sm">
                        {fabric}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-3">
                <h4 className="font-medium">Colors</h4>
                <div className="space-y-2">
                  {colors.map((color) => (
                    <div key={color} className="flex items-center space-x-2">
                      <Checkbox
                        id={color}
                        checked={selectedColors.includes(color)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedColors([...selectedColors, color])
                          } else {
                            setSelectedColors(selectedColors.filter((c) => c !== color))
                          }
                        }}
                      />
                      <Label htmlFor={color} className="text-sm">
                        {color}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredSarees.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground mb-4">No sarees found matching your criteria</p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredSarees.map((saree, index) => (
                  <SareeCard key={saree.id} saree={saree} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
