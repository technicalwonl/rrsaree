"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Saree, CartItem } from "./types"

interface CartContextType {
  items: CartItem[]
  addToCart: (saree: Saree, quantity?: number) => void
  removeFromCart: (sareeId: string) => void
  updateQuantity: (sareeId: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  isInCart: (sareeId: string) => boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart_items")
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error)
      }
    }
  }, [])

  // Save cart to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(items))
  }, [items])

  const addToCart = (saree: Saree, quantity = 1) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.saree.id === saree.id)

      if (existingItem) {
        return prevItems.map((item) =>
          item.saree.id === saree.id ? { ...item, quantity: item.quantity + quantity } : item,
        )
      } else {
        return [...prevItems, { saree, quantity }]
      }
    })
  }

  const removeFromCart = (sareeId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.saree.id !== sareeId))
  }

  const updateQuantity = (sareeId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(sareeId)
      return
    }

    setItems((prevItems) => prevItems.map((item) => (item.saree.id === sareeId ? { ...item, quantity } : item)))
  }

  const clearCart = () => {
    setItems([])
  }

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + item.saree.price * item.quantity, 0)
  }

  const isInCart = (sareeId: string) => {
    return items.some((item) => item.saree.id === sareeId)
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
