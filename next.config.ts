import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const WP_ORIGIN = 'http://origin.xgenious.com';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.0.102', 'xgenious.test'],
  experimental: {
    // Tree-shake these packages to only the specific exports that are imported
    optimizePackageImports: ['@tabler/icons-react', 'framer-motion'],
  },
  images: {
    // AVIF first (≈30% smaller than WebP) → fewer LCP bytes for hero images on mobile
    formats: ['image/avif', 'image/webp'],
    // Cache optimized images for 31 days (Next default is 60s) — avoids re-optimizing
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xgenious.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        // Platform redirect — does not invoke middleware or a function.
        source: '/:path*',
        has: [{ type: 'host', value: 'www.xgenious.com' }],
        destination: 'https://xgenious.com/:path*',
        permanent: true,
      },
      {
        // Keyword-optimised URL replaced the original brand slug.
        source: '/free-software/genius-books',
        destination: '/free-software/free-accounting-software',
        permanent: true,
      },
      {
        // Cyber Monday runs on /black-friday (Nov 30 – Dec 31 view). Temporary so
        // browsers don't cache it if this ever becomes its own page.
        source: '/:slug(cyber-monday|cybermonday)',
        destination: '/black-friday',
        permanent: false,
      },
      {
        // Retired Rank Math page sitemap. Page URLs are in the Next.js sitemap.
        source: '/page-sitemap.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        // Retired Rank Math product sitemap. Product URLs are in the Next.js sitemap.
        source: '/product-sitemap.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        // Old WordPress service URL. Without this, the fallback rewrite proxies it
        // to WordPress, where Rank Math 301s it to /?page_id=24713 (the homepage).
        // permanent → 308, matching the other service redirects.
        source: '/services/mobile-app-development',
        destination: '/mobile-app-development',
        permanent: true,
      },
      // Retired industry landing pages. Content lives in the AI Agents by Industry
      // section on /ai-agent-development-services. permanent → 308.
      {
        source: '/ai-agents-for-ecommerce',
        destination: '/ai-agent-development-services#industry-ecommerce',
        permanent: true,
      },
      {
        source: '/ai-agents-for-education',
        destination: '/ai-agent-development-services#industry-education',
        permanent: true,
      },
      {
        source: '/ai-agents-for-finance',
        destination: '/ai-agent-development-services#industry-finance',
        permanent: true,
      },
      {
        source: '/ai-agents-for-healthcare',
        destination: '/ai-agent-development-services#industry-healthcare',
        permanent: true,
      },
      {
        source: '/ai-agents-for-hr-recruiting',
        destination: '/ai-agent-development-services#industry-hr-recruiting',
        permanent: true,
      },
      {
        source: '/ai-agents-for-logistics',
        destination: '/ai-agent-development-services#industry-logistics',
        permanent: true,
      },
      {
        source: '/ai-agents-for-real-estate',
        destination: '/ai-agent-development-services#industry-real-estate',
        permanent: true,
      },
      {
        source: '/ai-agents-for-saas',
        destination: '/ai-agent-development-services#industry-saas',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          // AI agents requesting text/markdown get llms.txt. Browsers send
          // text/html and do not match. Paths with a dot, /api, and /_next
          // are excluded, matching the previous middleware check.
          source: '/((?!api|_next|.*\\.).*)',
          has: [{ type: 'header', key: 'accept', value: '.*text/markdown.*' }],
          destination: '/llms.txt',
        },
        // Confirmed hard 404s with no replacement page. beforeFiles runs before
        // the vercel.json `/:name-sitemap.xml` rewrite, which would otherwise
        // proxy these names to a WordPress HTML 404. 410 tells Google they are gone.
        { source: '/locations.kml', destination: '/api/seo-gone' },
        { source: '/author-sitemap.xml', destination: '/api/seo-gone' },
        { source: '/local-sitemap.xml', destination: '/api/seo-gone' },
        { source: '/news-sitemap.xml', destination: '/api/seo-gone' },
        { source: '/video-sitemap.xml', destination: '/api/seo-gone' },
      ],
      fallback: [
        {
          // Unknown single-segment slugs are WordPress posts. Checked after
          // App Router pages, so a new page.tsx wins without a route allowlist.
          // Dots are static files and must not be proxied; ".md" is below.
          source: '/:slug((?![^/]*\\.).+)',
          destination: `${WP_ORIGIN}/:slug/`,
        },
        {
          source: '/:slug.md',
          destination: `${WP_ORIGIN}/:slug.md`,
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self' https://preview.codecanyon.net",
          },
          {
            key: 'Link',
            value: '</.well-known/api-catalog>; rel="api-catalog", </llms.txt>; rel="describedby"; type="text/markdown"',
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [
          { key: 'Content-Type', value: 'text/markdown; charset=utf-8' },
        ],
      },
      {
        source: '/.well-known/api-catalog',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
        ],
      },
      {
        source: '/.well-known/oauth-authorization-server',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
        ],
      },
      {
        source: '/.well-known/oauth-protected-resource',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
        ],
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  release: { create: false },
  // No tunnelRoute. The DSN host is debug-ingest.taskip.net, and the SDK only
  // tunnels Sentry SaaS DSNs (o<id>.ingest.sentry.io), so "/monitoring" never
  // received events. Dropping it removes a rewrite that would otherwise proxy
  // crafted /monitoring?o=&p= requests at sentry.io.
  silent: true,
  // debugId markers are injected into build output automatically (no config
  // flag needed in this SDK version) — scripts/upload-sourcemaps.mjs reads
  // them to match source maps to events since we have no SENTRY_AUTH_TOKEN.
  sourcemaps: { disable: false, deleteSourcemapsAfterUpload: false },
  widenClientFileUpload: true,
});
