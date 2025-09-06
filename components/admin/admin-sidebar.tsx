"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Bell,
  ImageIcon,
  Tags,
  FileText,
  ChevronLeft,
  Menu,
  LogOut,
  User,
  Home,
  ShoppingBag,
  PlusCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useMediaQuery } from "@/hooks/use-mobile"

interface AdminSidebarProps {
  isOpen: boolean
  onToggle: () => void
}

const navigation = [
  { 
    name: "Dashboard", 
    href: "/admin/dashboard", 
    icon: LayoutDashboard,
    description: "Overview of your store"
  },
  { 
    name: "Sarees", 
    href: "/admin/sarees", 
    icon: ShoppingBag, 
    badge: "12",
    description: "Manage your saree collection"
  },
  { 
    name: "Add New", 
    href: "/admin/sarees/new", 
    icon: PlusCircle,
    description: "Add new saree to collection"
  },
  { 
    name: "Orders", 
    href: "/admin/orders", 
    icon: ShoppingCart, 
    badge: "3",
    description: "View and manage orders"
  },
  { 
    name: "Customers", 
    href: "/admin/customers", 
    icon: Users,
    description: "Manage customer accounts"
  },
  { 
    name: "Categories", 
    href: "/admin/categories", 
    icon: Tags,
    description: "Organize your products"
  },
  { 
    name: "Analytics", 
    href: "/admin/analytics", 
    icon: BarChart3,
    description: "View store analytics"
  },
  { 
    name: "Media", 
    href: "/admin/media", 
    icon: ImageIcon,
    description: "Manage media files"
  },
  { 
    name: "Reports", 
    href: "/admin/reports", 
    icon: FileText,
    description: "Generate and view reports"
  },
  { 
    name: "Notifications", 
    href: "/admin/notifications", 
    icon: Bell, 
    badge: "2",
    description: "View system notifications"
  },
  { 
    name: "Settings", 
    href: "/admin/settings", 
    icon: Settings,
    description: "Configure store settings"
  },
]

export function AdminSidebar({ isOpen, onToggle }: AdminSidebarProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const isMobile = useMediaQuery("(max-width: 1024px)")

  // Close sidebar when a navigation item is clicked on mobile
  const handleNavigation = () => {
    if (isMobile) {
      onToggle()
    }
  }

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={onToggle}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : -280,
          width: isOpen ? 280 : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ 
          type: "spring",
          damping: 25,
          stiffness: 300,
        }}
        className={cn(
          "fixed left-0 top-0 z-50 h-full bg-card border-r shadow-xl",
          "lg:relative lg:translate-x-0 lg:opacity-100 lg:w-70",
          isOpen ? "block" : "hidden lg:block"
        )}
        aria-label="Admin navigation"
      >
        <div className="flex h-full flex-col overflow-hidden">
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-6 border-b">
            <Link href="/admin/dashboard" className="flex items-center space-x-2">
              <div className="text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                RR Sarees
              </div>
              <Badge variant="outline" className="text-xs">Admin</Badge>
            </Link>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onToggle} 
              className="lg:hidden"
              aria-label="Toggle sidebar"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </div>

          {/* User Profile */}
          <div className="p-4 border-b">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src="" alt={user?.name || "Admin"} />
                <AvatarFallback className="bg-gradient-to-r from-orange-500 to-pink-500 text-white">
                  {user?.name?.charAt(0) || 'A'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user?.name || 'Admin'}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email || 'admin@example.com'}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-2 px-3">
            <ul className="space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.name}>
                    <Link 
                      href={item.href} 
                      onClick={handleNavigation}
                      className="block"
                      title={item.description}
                    >
                      <motion.div
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                          isActive
                            ? "bg-gradient-to-r from-orange-50 to-pink-50 dark:from-orange-900/30 dark:to-pink-900/30 text-orange-600 dark:text-orange-400 border-l-4 border-orange-500"
                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                        )}
                      >
                        <div className="flex items-center space-x-3">
                          <item.icon className={cn("h-5 w-5", isActive ? "text-orange-500" : "")} />
                          <span>{item.name}</span>
                        </div>
                        {item.badge && (
                          <Badge 
                            variant={isActive ? "default" : "outline"} 
                            className={cn(
                              "text-xs h-5 px-1.5",
                              isActive ? "bg-white/20" : ""
                            )}
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </motion.div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="border-t p-4 space-y-2">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link href="/" className="flex items-center space-x-2">
                <Home className="h-4 w-4" />
                <span>Visit Store</span>
              </Link>
            </Button>
            
            <Button 
              variant="ghost" 
              className="w-full justify-start text-muted-foreground hover:text-foreground"
              onClick={logout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
            
            <div className="pt-2 text-center">
              <p className="text-xs text-muted-foreground">RR Sarees Admin v1.0.0</p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}
