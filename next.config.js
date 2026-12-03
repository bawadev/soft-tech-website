/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  eslint: {
    // Disable ESLint during builds
    ignoreDuringBuilds: true,
  },
  images: {
    // No remote hosts: every image is a local file under public/, so the image
    // optimizer never fetches a third party at request time (a deleted Unsplash
    // photo produced a 404 hero and recurring optimizer errors — OPS-360).
    // scripts/check-remote-images.mjs runs before `next build` and refuses a
    // remote image URL in data/ that does not answer 200.
    remotePatterns: [],
  },
  reactStrictMode: true,
}

module.exports = nextConfig
