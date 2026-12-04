/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  bundlePagesRouterDependencies: true,
  transpilePackages: ['sanitize-html', 'htmlparser2'],
  experimental: { esmExternals: 'loose' },
  images: {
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
