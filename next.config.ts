import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export, served by a Cloudflare Worker (see wrangler.jsonc).
  output: "export",
  // The default image optimiser needs a server; images are served as they are.
  images: { unoptimized: true },
};

export default nextConfig;
