"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Package, ShoppingCart, Users, IndianRupee, Eye, Plus } from "lucide-react"
import { ProtectedRoute } from "@/components/admin/protected-route"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { AnimatedButton } from "@/components/ui/animated-button"
import { formatPrice } from "@/lib/utils"
import { sarees } from "@/lib/data"
import Link from "next/link"
import Image from "next/image"

const stats = [
  {
    title: "Total Revenue",
    value: "₹2,45,680",
    change: "+12.5%",
    trend: "up",
    icon: IndianRupee,
    description: "From last month",
  },
  {
    title: "Total Orders",
    value: "156",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart,
    description: "From last month",
  },
  {
    title: "Total Customers",
    value: "89",
    change: "+15.3%",
    trend: "up",
    icon: Users,
    description: "From last month",
  },
  {
    title: "Products",
    value: "24",
    change: "-2.1%",
    trend: "down",
    icon: Package,
    description: "From last month",
  },
]

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Priya Sharma",
    email: "priya@example.com",
    amount: 15999,
    status: "confirmed",
    date: new Date("2024-01-15"),
  },
  {
    id: "ORD-002",
    customer: "Anita Reddy",
    email: "anita@example.com",
    amount: 8999,
    status: "pending",
    date: new Date("2024-01-14"),
  },
  {
    id: "ORD-003",
    customer: "Meera Patel",
    email: "meera@example.com",
    amount: 22999,
    status: "shipped",
    date: new Date("2024-01-13"),
  },
  {
    id: "ORD-004",
    customer: "Kavya Singh",
    email: "kavya@example.com",
    amount: 2999,
    status: "delivered",
    date: new Date("2024-01-12"),
  },
]

const topSarees = sarees.slice(0, 5)

export default function AdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "shipped":
        return "bg-purple-100 text-purple-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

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
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back! Here's what's happening with your store.</p>
              </div>
              <div className="flex items-center gap-2">
                <AnimatedButton asChild>
                  <Link href="/admin/sarees/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Saree
                  </Link>
                </AnimatedButton>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        {stat.trend === "up" ? (
                          <TrendingUp className="h-3 w-3 text-green-500" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        )}
                        <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>{stat.change}</span>
                        <span>{stat.description}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Recent Orders</CardTitle>
                      <CardDescription>Latest orders from your customers</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/admin/orders">
                        <Eye className="h-4 w-4 mr-2" />
                        View All
                      </Link>
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentOrders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-3 rounded-lg border">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{order.customer.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium">{order.customer}</p>
                              <p className="text-xs text-muted-foreground">{order.id}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">{formatPrice(order.amount)}</p>
                            <Badge className={`text-xs ${getStatusColor(order.status)}`}>{order.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Top Selling Sarees */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Top Selling Sarees</CardTitle>
                      <CardDescription>Your best performing products</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/admin/sarees">
                        <Eye className="h-4 w-4 mr-2" />
                        View All
                      </Link>
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topSarees.map((saree, index) => (
                        <div key={saree.id} className="flex items-center space-x-3 p-3 rounded-lg border">
                          <div className="relative h-12 w-12 rounded-md overflow-hidden">
                            <Image
                              src={saree.images[0] || "/placeholder.svg"}
                              alt={saree.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{saree.name}</p>
                            <p className="text-xs text-muted-foreground">{saree.category.name}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">{formatPrice(saree.price)}</p>
                            <p className="text-xs text-muted-foreground">#{index + 1}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks to manage your store</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <AnimatedButton variant="outline" className="h-20 flex-col" asChild>
                      <Link href="/admin/sarees/new">
                        <Package className="h-6 w-6 mb-2" />
                        Add New Saree
                      </Link>
                    </AnimatedButton>
                    <AnimatedButton variant="outline" className="h-20 flex-col" asChild>
                      <Link href="/admin/orders">
                        <ShoppingCart className="h-6 w-6 mb-2" />
                        Manage Orders
                      </Link>
                    </AnimatedButton>
                    <AnimatedButton variant="outline" className="h-20 flex-col" asChild>
                      <Link href="/admin/customers">
                        <Users className="h-6 w-6 mb-2" />
                        View Customers
                      </Link>
                    </AnimatedButton>
                    <AnimatedButton variant="outline" className="h-20 flex-col" asChild>
                      <Link href="/admin/analytics">
                        <TrendingUp className="h-6 w-6 mb-2" />
                        View Analytics
                      </Link>
                    </AnimatedButton>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
