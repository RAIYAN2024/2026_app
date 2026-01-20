import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: ["lzd-img-global.slatic.net"],
  },
};
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
