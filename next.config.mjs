/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    domains: ['localhost'],
  },
  output: 'export',
  distDir: 'out',
  trailingSlash: true,
  // Disable server-side rendering (SSR) for all pages by default
  // You can enable it on a per-page basis with `export const dynamic = 'force-static'`
  experimental: {
    serverActions: false,
  },
  // Add any environment variables that need to be available at build time
  env: {
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
  },
  // Handle static export paths
  exportPathMap: async function() {
    return {
      '/': { page: '/' },
      '/sarees': { page: '/sarees' },
      '/cart': { page: '/cart' },
      '/admin/login': { page: '/admin/login' },
      // Add other static paths as needed
    }
  },
  // Handle 404 page
  async rewrites() {
    return [
      {
        source: '/:path*',
        destination: '/404',
      },
    ]
  },
}

export default nextConfig
