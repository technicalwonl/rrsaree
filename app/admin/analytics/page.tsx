"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Users, ShoppingBag, IndianRupee, Eye } from "lucide-react"
import { ProtectedRoute } from "@/components/admin/protected-route"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { formatPrice } from "@/lib/utils"

// Mock analytics data
const analyticsData = {
  revenue: {
    current: 125000,
    previous: 98000,
    growth: 27.6,
  },
  orders: {
    current: 45,
    previous: 38,
    growth: 18.4,
  },
  customers: {
    current: 156,
    previous: 142,
    growth: 9.9,
  },
  avgOrderValue: {
    current: 2778,
    previous: 2579,
    growth: 7.7,
  },
}

const topProducts = [
  { name: "Royal Banarasi Silk Saree", sales: 25, revenue: 399975, growth: 15.2 },
  { name: "Kanjivaram Silk Saree", sales: 18, revenue: 413982, growth: 8.7 },
  { name: "Designer Cotton Saree", sales: 32, revenue: 95968, growth: -2.1 },
  { name: "Bridal Heavy Work Lehenga", sales: 8, revenue: 367992, growth: 22.5 },
]

const categoryPerformance = [
  { name: "Silk Sarees", percentage: 45, revenue: 562500 },
  { name: "Designer Sarees", percentage: 28, revenue: 350000 },
  { name: "Wedding Sarees", percentage: 18, revenue: 225000 },
  { name: "Cotton Sarees", percentage: 9, revenue: 112500 },
]

export default function AnalyticsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const MetricCard = ({
    title,
    value,
    previousValue,
    growth,
    icon: Icon,
    format = "number",
  }: {
    title: string
    value: number
    previousValue: number
    growth: number
    icon: any
    format?: "number" | "currency"
  }) => {
    const isPositive = growth > 0
    const formattedValue = format === "currency" ? formatPrice(value) : value.toLocaleString()

    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <p className="text-3xl font-bold">{formattedValue}</p>
              <div className="flex items-center space-x-2">
                {isPositive ? (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
                <span className={`text-sm font-medium ${isPositive ? "text-green-500" : "text-red-500"}`}>
                  {isPositive ? "+" : ""}
                  {growth.toFixed(1)}%
                </span>
                <span className="text-sm text-muted-foreground">vs last month</span>
              </div>
            </div>
            <div className={`p-3 rounded-full ${isPositive ? "bg-green-100" : "bg-red-100"}`}>
              <Icon className={`h-6 w-6 ${isPositive ? "text-green-600" : "text-red-600"}`} />
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <AdminSidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(!isSidebarOpen)} />

        <div className="lg:pl-70">
          <AdminHeader onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} isMobileMenuOpen={isSidebarOpen} />

          <main className="p-6">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold">Analytics</h1>
                  <p className="text-muted-foreground">Track your business performance and insights</p>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0 }}
                >
                  <MetricCard
                    title="Total Revenue"
                    value={analyticsData.revenue.current}
                    previousValue={analyticsData.revenue.previous}
                    growth={analyticsData.revenue.growth}
                    icon={IndianRupee}
                    format="currency"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <MetricCard
                    title="Total Orders"
                    value={analyticsData.orders.current}
                    previousValue={analyticsData.orders.previous}
                    growth={analyticsData.orders.growth}
                    icon={ShoppingBag}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <MetricCard
                    title="Total Customers"
                    value={analyticsData.customers.current}
                    previousValue={analyticsData.customers.previous}
                    growth={analyticsData.customers.growth}
                    icon={Users}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <MetricCard
                    title="Avg Order Value"
                    value={analyticsData.avgOrderValue.current}
                    previousValue={analyticsData.avgOrderValue.previous}
                    growth={analyticsData.avgOrderValue.growth}
                    icon={TrendingUp}
                    format="currency"
                  />
                </motion.div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Top Products */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Top Performing Products</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {topProducts.map((product, index) => (
                          <div key={product.name} className="flex items-center justify-between p-4 rounded-lg border">
                            <div className="space-y-1">
                              <p className="font-medium">{product.name}</p>
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <span>{product.sales} sales</span>
                                <span>{formatPrice(product.revenue)} revenue</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge variant={product.growth > 0 ? "default" : "destructive"}>
                                {product.growth > 0 ? "+" : ""}
                                {product.growth}%
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Category Performance */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Category Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {categoryPerformance.map((category, index) => (
                          <div key={category.name} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">{category.name}</span>
                              <span className="text-sm text-muted-foreground">{formatPrice(category.revenue)}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <Progress value={category.percentage} className="flex-1" />
                              <span className="text-sm font-medium w-12 text-right">{category.percentage}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Additional Insights */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <Eye className="h-8 w-8 text-blue-500" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Page Views</p>
                        <p className="text-2xl font-bold">12,543</p>
                        <p className="text-sm text-green-500">+8.2% from last month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-8 w-8 text-green-500" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Conversion Rate</p>
                        <p className="text-2xl font-bold">3.2%</p>
                        <p className="text-sm text-green-500">+0.4% from last month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <Users className="h-8 w-8 text-purple-500" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Return Customers</p>
                        <p className="text-2xl font-bold">68%</p>
                        <p className="text-sm text-green-500">+5.1% from last month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
