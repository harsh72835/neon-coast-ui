import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Registry JSON is served from /public/r with permissive CORS so the shadcn CLI can fetch it.
  async headers() {
    return [
      {
        source: "/r/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ]
  },
}

export default nextConfig
