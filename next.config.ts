import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // CMS lives in public/admin; open it at /admin
  async rewrites() {
    return [{ source: '/admin', destination: '/admin/index.html' }]
  },
}

export default nextConfig
