import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import path from "path";

const payloadConfigPath = path.resolve(process.cwd(), "src/payload.config.ts");

const nextConfig: NextConfig = {
  trailingSlash: true,
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      {
        source: "/segmentos/fitness",
        destination: "/segmentos/fitness-e-running/",
        permanent: true,
      },
      {
        source: "/sobre-nos",
        destination: "/empresa/",
        permanent: true,
      },
      {
        source: "/segmentos/futebol-americano",
        destination: "/futebol-americano/",
        statusCode: 301,
      },
      {
        source: "/sample-page",
        destination: "/",
        permanent: true,
      },
      {
        source: "/hello-world",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wp-admin",
        destination: "/admin",
        permanent: true,
      },
      {
        source: "/trofeus",
        destination: "/trofeus-e-medalhas/",
        permanent: true,
      },
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/wp-content/themes/gtx-sports-theme/assets/logo-white.svg",
        destination: "/logo-white.svg",
        statusCode: 301,
      },
      {
        source: "/wp-content/themes/gtx-sports-theme/assets/:path*",
        destination: "/img/assets/:path*",
        statusCode: 301,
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
