"use client"

import React, { useState, useEffect, ReactNode } from 'react';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import { useIsTablet } from '@/hooks/use-mobile';
import { AuthProvider } from '@/lib/auth';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { AdminHeader } from '@/components/admin/admin-header';

const inter = Inter({ subsets: ['latin'] });

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isTablet = useIsTablet();

  // Close sidebar when switching to mobile view
  useEffect(() => {
    if (isTablet) {
      setIsSidebarOpen(false);
    } else {
      setIsSidebarOpen(true);
    }
  }, [isTablet]);

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const sidebar = document.querySelector('aside');
      const menuButton = document.querySelector('[data-menu-button]');
      
      if (
        isSidebarOpen && 
        isTablet && 
        sidebar && 
        !sidebar.contains(target) && 
        menuButton && 
        !menuButton.contains(target)
      ) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSidebarOpen, isTablet]);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>RR Sarees - Admin Dashboard</title>
        <meta name="description" content="RR Sarees Admin Dashboard" />
      </head>
      <body className={`${inter.className} min-h-screen bg-background`}>
        <AuthProvider>
          <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
            <AdminSidebar 
              isOpen={isSidebarOpen} 
              onToggle={() => setIsSidebarOpen(!isSidebarOpen)} 
            />
            
            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <AdminHeader 
                onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} 
                isMobileMenuOpen={isSidebarOpen} 
              />
              
              <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto w-full">
                  {children}
                </div>
              </main>
              
              <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 md:px-6">
                <div className="max-w-7xl mx-auto text-center text-sm text-gray-500 dark:text-gray-400">
                  © {new Date().getFullYear()} RR Sarees Admin. All rights reserved.
                </div>
              </footer>
            </div>
          </div>
          
          <Toaster position="top-right" richColors closeButton />
        </AuthProvider>
      </body>
    </html>
  );
}
