"use client"

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, LogOut, Settings, User, Menu, X, Home, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu';
import { NotificationCenter } from '@/components/notifications/notification-center';
import { useAuth } from '@/lib/auth';
import { useNotifications } from '@/lib/notifications';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface AdminHeaderProps {
  onMenuToggle?: () => void;
  isMobileMenuOpen?: boolean;
  className?: string;
}

export function AdminHeader({ 
  onMenuToggle, 
  isMobileMenuOpen = false, 
  className 
}: AdminHeaderProps) {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = useCallback(() => {
    logout();
    window.location.href = '/admin/login';
  }, [logout]);

  const toggleNotifications = useCallback(() => {
    setShowNotifications(prev => !prev);
  }, []);

  const closeNotifications = useCallback(() => {
    setShowNotifications(false);
  }, []);

  const userInitial = user?.name?.charAt(0).toUpperCase() || 'A';
  const userRole = user?.role === 'super_admin' ? 'Super Admin' : 'Admin';

  return (
    <>
      <header 
        className={cn(
          'sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
          className
        )}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden" 
              onClick={onMenuToggle}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center space-x-2"
            >
              <Link 
                href="/admin/dashboard" 
                className="text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent"
              >
                RR Sarees
              </Link>
              <Badge variant="outline" className="hidden sm:inline-flex">
                Admin
              </Badge>
            </motion.div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative" 
              onClick={toggleNotifications}
              aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}`}
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
              {unreadCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className={cn(
                    'absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs',
                    'animate-pulse'
                  )}
                >
                  <span className="sr-only">{unreadCount} unread notifications</span>
                  <span aria-hidden="true">{unreadCount > 9 ? '9+' : unreadCount}</span>
                </Badge>
              )}
            </Button>

            <DropdownMenu onOpenChange={setIsUserMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className={cn(
                    'relative h-9 w-9 rounded-full transition-all',
                    'hover:ring-2 hover:ring-orange-500/20 hover:bg-orange-50 dark:hover:bg-orange-900/20',
                    isUserMenuOpen && 'ring-2 ring-orange-500/50'
                  )}
                  aria-label="User menu"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.image} alt={user?.name} />
                    <AvatarFallback className="bg-gradient-to-r from-orange-500 to-pink-500 text-white">
                      {userInitial}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                className="w-72 p-2" 
                align="end" 
                forceMount
                sideOffset={8}
              >
                <DropdownMenuLabel className="p-4">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user?.image} alt={user?.name} />
                      <AvatarFallback className="bg-gradient-to-r from-orange-500 to-pink-500 text-white">
                        {userInitial}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
                      <p className="text-xs text-muted-foreground truncate">{user?.email || ''}</p>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {userRole}
                      </Badge>
                    </div>
                  </div>
                </DropdownMenuLabel>
                
                <DropdownMenuGroup className="p-1">
                  <DropdownMenuItem asChild>
                    <Link 
                      href="/admin/profile" 
                      className="w-full flex items-center px-2 py-1.5 rounded-md text-sm hover:bg-accent"
                    >
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link 
                      href="/admin/settings" 
                      className="w-full flex items-center px-2 py-1.5 rounded-md text-sm hover:bg-accent"
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link 
                      href="/help" 
                      className="w-full flex items-center px-2 py-1.5 rounded-md text-sm hover:bg-accent"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <HelpCircle className="mr-2 h-4 w-4" />
                      <span>Help & Support</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuGroup className="p-1">
                  <DropdownMenuItem asChild>
                    <Link 
                      href="/" 
                      className="w-full flex items-center px-2 py-1.5 rounded-md text-sm hover:bg-accent"
                    >
                      <Home className="mr-2 h-4 w-4" />
                      <span>Visit Store</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={handleLogout} 
                    className="w-full flex items-center px-2 py-1.5 rounded-md text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Notification Center */}
      <NotificationCenter isOpen={showNotifications} onClose={() => setShowNotifications(false)} />
    </>
  )
}
