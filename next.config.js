// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Enable WebP support
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Optimize build output
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Enable static exports for simpler deployment
  output: 'standalone',
}

module.exports = nextConfig