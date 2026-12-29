import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  agentRules: false,
  experimental: {
    globalNotFound: true,
    agentUpgrade: false,
  },
  async redirects() {
    return [
      {
        source: "/gantt-chart",
        destination: "https://gantt.jaeungkim.com",
        permanent: true,
      },
    ];
  },
  images: {
    deviceSizes: [640, 828, 1080, 1200],
    minimumCacheTTL: 31536000,
    formats: ["image/avif", "image/webp"],
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter"],
  },
});

export default withMDX(nextConfig);
