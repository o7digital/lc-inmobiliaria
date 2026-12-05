/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  bundlePagesRouterDependencies: true,
  transpilePackages: ['sanitize-html', 'htmlparser2'],
  experimental: { esmExternals: 'loose' },
  images: {
    formats: ["image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600, 1920],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lc-directus-backend-production.up.railway.app',
        port: '',
        pathname: '/assets/**',
      },
      {
        protocol: 'https',
        hostname: 'www.datocms-assets.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cda.datocms-assets.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig
