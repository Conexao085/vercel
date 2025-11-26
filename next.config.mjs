// next.config.mjs
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true
  },
  typescript: {
    ignoreBuildErrors: true
  },
  images: {
    unoptimized: true,
    domains: ["cdn.discordapp.com"]
  }
}

export default nextConfig