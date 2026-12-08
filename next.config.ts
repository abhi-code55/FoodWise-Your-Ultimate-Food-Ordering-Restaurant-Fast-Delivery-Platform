import type { NextConfig } from 'next';

const envBasePath = process.env.NEXT_PUBLIC_BASE_PATH;
const githubRepo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserOrOrgPages = githubRepo?.endsWith('.github.io');

const basePath =
  envBasePath !== undefined
    ? envBasePath
    : process.env.GITHUB_ACTIONS === 'true' && githubRepo && !isUserOrOrgPages
      ? `/${githubRepo}`
      : '';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  transpilePackages: ['motion'],
  webpack: (config, { dev }) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
