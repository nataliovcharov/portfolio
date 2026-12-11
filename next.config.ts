import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Let .mdx files be imported as React components.
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // 90 keeps the small text in screenshots sharp
  images: { qualities: [75, 90] },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
