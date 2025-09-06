"use client"

import { createContext, useContext, useState, useEffect, type ReactNode, useCallback } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import type { AdminUser } from "./types"

// Client-side hashing is removed for development
// In production, implement proper server-side password hashing

interface AuthContextType {
  user: AdminUser | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Store admin users with hashed passwords (in production, this should be in a database)
const ADMIN_USERS: AdminUser[] = [
  {
    id: "1",
    email: "sheshank1206@gmail.com",
    name: "Admin User",
    role: "admin",
  },
  {
    id: "2",
    email: "superadmin@rrsarees.com",
    name: "Super Admin",
    role: "super_admin",
  },
]

// For development only - store plain text passwords (in production, use environment variables and proper hashing)
const PASSWORDS: Record<string, string> = {
  "sheshank1206@gmail.com": "rekha2004",
  "superadmin@rrsarees.com": "z9y8x7w6v5u4t3s2r1q0"
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session on mount
    const savedUser = localStorage.getItem("admin_user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        localStorage.removeItem("admin_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true)
      
      // Basic validation
      if (!email || !password) {
        toast.error("Please enter both email and password")
        return false
      }

      // Find user
      const adminUser = ADMIN_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase())
      if (!adminUser) {
        toast.error("Invalid email or password")
        return false
      }

      // For development only - compare plain text passwords (case-insensitive)
      // In production, use proper password hashing and comparison
      const isValidPassword = PASSWORDS[adminUser.email]?.toLowerCase() === password.toLowerCase()

      if (!isValidPassword) {
        toast.error("Invalid email or password")
        return false
      }

      // Set user in state and localStorage
      setUser(adminUser)
      localStorage.setItem("admin_user", JSON.stringify(adminUser))
      
      toast.success("Login successful!")
      return true
    } catch (error) {
      console.error("Login error:", error)
      toast.error("An error occurred during login. Please try again.")
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = () => {
    setUser(null)
    localStorage.removeItem("admin_user")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export function useRequireAuth() {
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && !user) {
      window.location.href = "/admin/login"
    }
  }, [user, isLoading])

  return { user, isLoading }
}
