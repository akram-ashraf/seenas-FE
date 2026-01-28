/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.seenashomely.com', 'localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.seenashomely.com',
      },
    ],
  },
}

module.exports = nextConfig
