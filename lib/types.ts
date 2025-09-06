export interface Saree {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: SareeCategory
  fabric: string
  color: string
  pattern: string
  occasion: string[]
  inStock: boolean
  stockCount: number
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export interface SareeCategory {
  id: string
  name: string
  slug: string
  description: string
  image: string
}

export interface CartItem {
  saree: Saree
  quantity: number
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  createdAt: Date
  read: boolean
}

export interface AdminUser {
  id: string
  email: string
  name: string
  role: "admin" | "super_admin"
}

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  items: CartItem[]
  totalAmount: number
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
  createdAt: Date
  updatedAt: Date
}
