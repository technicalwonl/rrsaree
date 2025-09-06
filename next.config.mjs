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
  
  // For static exports
  experimental: {
    // Enable server actions if needed
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  
  // Environment variables
  env: {
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
  },
  
  // For static export with App Router
  generateBuildId: async () => 'build',
  
  // Handle 404 page for static export
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'vercel.app',
          },
        ],
        destination: 'https://rrshop.vercel.app/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
