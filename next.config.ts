import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        port: "",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/about/About", destination: "/about", permanent: true },
      { source: "/albums/Albums", destination: "/albums", permanent: true },
      { source: "/gigs/Gigs", destination: "/gigs", permanent: true },
      { source: "/lyrics/Lyrics", destination: "/lyrics", permanent: true },
      { source: "/members/Members", destination: "/members", permanent: true },
      { source: "/merch/Merch", destination: "/merch", permanent: true },
      { source: "/videos/Videos", destination: "/videos", permanent: true },
      { source: "/global", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
