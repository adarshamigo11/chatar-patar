/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      // Ensure favicon requests resolve to the site logo to avoid 404 loops
      { source: "/favicon.ico", destination: "/Chatar Patar Logo Web@2x.png" },
    ]
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/our-team", destination: "/team", permanent: true },
      { source: "/founder", destination: "/founder-story", permanent: true },
      { source: "/press", destination: "/in-press", permanent: true },
      { source: "/get-franchise", destination: "/franchising", permanent: true },
      { source: "/apply-now", destination: "/franchise", permanent: true },
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/blog/:slug", destination: "/blogs/:slug", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/roi", destination: "/roi-calculator", permanent: true },
      { source: "/international-franchise", destination: "/international", permanent: true },
    ]
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "source.unsplash.com" },
      { protocol: "https", hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
}

export default nextConfig
