import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import path from "path";

const payloadConfigPath = path.resolve(process.cwd(), "src/payload.config.ts");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/segmentos/fitness",
        destination: "/segmentos/fitness-e-running",
        permanent: true,
      },
    ];
  },
  turbopack: {
    resolveAlias: {
      "@payload-config": payloadConfigPath,
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "@payload-config": payloadConfigPath,
    };
    return config;
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
