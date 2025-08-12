// DONE REVIEWING: GITHUB COMMIT ☠️
/** @type {import('next').NextConfig} */
const CompressionWebpackPlugin = require("compression-webpack-plugin")

const nextConfig = {
  compress: true,
  trailingSlash: true,
  images: {unoptimized: true},
  typescript: {ignoreBuildErrors: true},
  eslint: {ignoreDuringBuilds: true},
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/tutors/:slug",
        destination: "/tutors/:slug"
      }
    ]
  },
  webpack: (config) => {
    config.plugins.push(
      new CompressionWebpackPlugin({
        test: /\.js$|\.css$|\.html$/
      })
    )

    return config
  }
}

module.exports = nextConfig
