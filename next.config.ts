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
    unoptimized: true,
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter"],
  },
});

export default withMDX(nextConfig);
