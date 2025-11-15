import type { NextConfig } from "next";
import path from "path";

const magicOAuthStub = path.resolve(
  process.cwd(),
  "src/lib/stubs/magic-oauth.ts"
);

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      "@magic-ext/oauth": magicOAuthStub,
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "@magic-ext/oauth": magicOAuthStub,
    };
    return config;
  },
};

export default nextConfig;
