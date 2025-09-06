import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AuthProvider } from "@/lib/auth"
import { NotificationProvider } from "@/lib/notifications"
import { CartProvider } from "@/lib/cart-context"
import { ToastProvider } from "@/components/ui/toast"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "RR Sarees - Premium Indian Sarees Collection",
  description:
    "Discover exquisite collection of silk, cotton, and designer sarees from RR Sarees. Premium quality traditional and modern sarees for every occasion.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            <AuthProvider>
              <NotificationProvider>
                <CartProvider>
                  <ToastProvider>{children}</ToastProvider>
                </CartProvider>
              </NotificationProvider>
            </AuthProvider>
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
