import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";
import { goneSources, legacyRedirects } from "./lib/seo-legacy-urls";

const WP_ORIGIN = 'http://origin.xgenious.com';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.0.102', 'xgenious.test'],
  // trailingSlash stays false (the default): canonical URLs have no slash.
  // Next otherwise inserts `/:path+/` → `/:path+` at the front of redirects(),
  // which 308s `/saas-pre-launch-checklist/` to the slashless old slug before
  // the rule below can send it to `/saas-launch-checklist` (an extra hop).
  // Skipping that insert lets this list own the order. The same slash strip
  // is appended at the end, after every specific redirect.
  skipTrailingSlashRedirect: true,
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
      {
        // Old blog slug. Rank Math 301s the slashless URL to
        // /saas-launch-checklist/, and the slashless canonical then needs
        // another 308. Both forms go straight to the canonical URL.
        // The slashless source also matches one trailing slash (Next adds
        // `(?:/)?` to redirect regexes). The explicit slash source still
        // matches that form if it is checked on its own, and it sits ahead
        // of the generic slash strip at the end of this list.
        source: '/saas-pre-launch-checklist',
        destination: '/saas-launch-checklist',
        permanent: true,
      },
      {
        source: '/saas-pre-launch-checklist/',
        destination: '/saas-launch-checklist',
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
      // Legacy URLs from the Search Console Not found (404) report.
      ...legacyRedirects,
      // Docs moved to docs.xgenious.com. These must beat the slash strip
      // below: vercel.json used to own /docs, but that ran after the strip,
      // so /docs/nexelit/ took 3 hops (strip, host change, docs adds slash).
      // Destinations keep the trailing slash that docs treats as canonical.
      // Slash forms are listed first so :path* cannot capture a trailing slash.
      {
        source: '/docs',
        destination: 'https://docs.xgenious.com/',
        permanent: true,
      },
      {
        source: '/docs/',
        destination: 'https://docs.xgenious.com/',
        permanent: true,
      },
      {
        source: '/docs/:path*/',
        destination: 'https://docs.xgenious.com/docs/:path*/',
        permanent: true,
      },
      {
        source: '/docs/:path*',
        destination: 'https://docs.xgenious.com/docs/:path*/',
        permanent: true,
      },
      // WordPress feeds 301 to the homepage. Slash forms used to strip first
      // (2 hops). Redirect both forms here so crawlers land on / in one hop.
      {
        source: '/feed/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/feed',
        destination: '/',
        permanent: true,
      },
      {
        source: '/feed/:path*/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/feed/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/:slug/feed/',
        destination: '/',
        permanent: true,
      },
      {
        source: '/:slug/feed',
        destination: '/',
        permanent: true,
      },
      // Date archives such as /2022/07/ and /2024/09/. Slash strip used to
      // run first; WordPress then 301d some months to / and 404d others.
      {
        source: '/:year(\\d{4})/:month(\\d{2})/',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/:year(\\d{4})/:month(\\d{2})',
        destination: '/blog',
        permanent: true,
      },
      {
        // Replaces the automatic trailing-slash redirect disabled above.
        // Source requires the slash, so slashless URLs do not match and
        // this cannot redirect a URL to itself. Must stay last.
        source: '/:path+/',
        destination: '/:path+',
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
        // Dead legacy URLs from the Search Console Not found (404) report.
        ...goneSources.map((source) => ({ source, destination: '/api/seo-gone' })),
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
