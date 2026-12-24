import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images:{
    remotePatterns:[
      {
        protocol:"https",
        hostname: "xyzhimywejxflmxheghu.supabase.co",
        pathname: "/storage/v1/object/public/media/**",
      },
        {
      protocol: "https",
      hostname: "vwbqllbismfowidkdnnh.supabase.co",
      pathname: "/storage/v1/object/public/media/**",
    },
            {
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "/**",
      },
    ],
  }
};

export default nextConfig;
