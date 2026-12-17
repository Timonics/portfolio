import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // The service was renamed; its old case-study link is already out there.
      { source: "/projects/cerebrus/case-study", destination: "/projects/cerberus/case-study", permanent: true },
      { source: "/projects/chatbin/case-study", destination: "/projects", permanent: true },
      { source: "/my-hub", destination: "/projects", permanent: true },
      { source: "/hire-me", destination: "/contact-me", permanent: true },
    ];
  },
};

export default nextConfig;
