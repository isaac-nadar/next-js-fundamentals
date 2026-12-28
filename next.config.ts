import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // A stray lockfile exists in a parent directory; pin the project root
    root: __dirname,
  },
}

export default nextConfig
