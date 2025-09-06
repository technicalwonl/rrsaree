"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, ShoppingBag, Eye, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedButton } from "@/components/ui/animated-button"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/components/ui/toast"
import { formatPrice, calculateDiscount } from "@/lib/utils"
import type { Saree } from "@/lib/types"

interface SareeCardProps {
  saree: Saree
  index?: number
}

export function SareeCard({ saree, index = 0 }: SareeCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { addToCart, isInCart } = useCart()
  const { addToast } = useToast()

  const discount = saree.originalPrice ? calculateDiscount(saree.originalPrice, saree.price) : 0

  const handleAddToCart = () => {
    if (!saree.inStock) return

    addToCart(saree)
    addToast({
      title: "Added to Cart",
      description: `${saree.name} has been added to your cart.`,
      type: "success",
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={saree.images[currentImageIndex] || "/placeholder.svg"}
          alt={saree.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {saree.featured && <Badge className="bg-orange-500 hover:bg-orange-600">Featured</Badge>}
          {discount > 0 && <Badge variant="destructive">{discount}% OFF</Badge>}
          {!saree.inStock && <Badge variant="secondary">Out of Stock</Badge>}
          {isInCart(saree.id) && <Badge className="bg-green-500 hover:bg-green-600">In Cart</Badge>}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 bg-white/90 hover:bg-white"
            onClick={() => setIsWishlisted(!isWishlisted)}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          <Button variant="secondary" size="icon" className="h-8 w-8 bg-white/90 hover:bg-white" asChild>
            <Link href={`/saree/${saree.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Image Dots */}
        {saree.images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {saree.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === currentImageIndex ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
            <Link href={`/saree/${saree.id}`}>{saree.name}</Link>
          </h3>
          <p className="text-xs text-muted-foreground">
            {saree.fabric} • {saree.color}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          ))}
          <span className="text-xs text-muted-foreground ml-1">(4.8)</span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="font-bold text-lg">{formatPrice(saree.price)}</span>
          {saree.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">{formatPrice(saree.originalPrice)}</span>
          )}
        </div>

        {/* Occasions */}
        <div className="flex flex-wrap gap-1">
          {saree.occasion.slice(0, 2).map((occasion) => (
            <Badge key={occasion} variant="outline" className="text-xs">
              {occasion}
            </Badge>
          ))}
          {saree.occasion.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{saree.occasion.length - 2}
            </Badge>
          )}
        </div>

        <AnimatedButton className="w-full" disabled={!saree.inStock} size="sm" onClick={handleAddToCart}>
          <ShoppingBag className="h-4 w-4 mr-2" />
          {!saree.inStock ? "Out of Stock" : isInCart(saree.id) ? "Added to Cart" : "Add to Cart"}
        </AnimatedButton>
      </div>
    </motion.div>
  )
}
