// Legacy xgenious.com URLs that Search Console reports as Not found (404).
// Audit: Dec 15, 2026. Each source answered 404; each destination answered 200.
// Imported by next.config.ts. Next.js matches each source with and without a
// trailing slash, so one entry covers both forms.

type Redirect = { source: string; destination: string; permanent: true };

// Same content, now at a new URL.
const sameContent: Redirect[] = [
  { source: '/blog/saas-product-market-fit', destination: '/saas-product-market-fit', permanent: true },
  { source: '/blog/on-demand-service-marketplace-development', destination: '/on-demand-service-marketplace-development', permanent: true },
  { source: '/blog/ai-agent-development', destination: '/ai-agent-development', permanent: true },
  { source: '/blog/ai-agent-development-cost', destination: '/ai-agent-development-cost', permanent: true },
  { source: '/blog/saas-mvp-vs-web-app', destination: '/saas-mvp-vs-web-app', permanent: true },
  { source: '/blog/saas-vs-marketplace', destination: '/saas-vs-marketplace', permanent: true },
  { source: '/blog/how-to-build-a-saas', destination: '/how-to-build-a-saas', permanent: true },
  { source: '/blog/best-school-management-software', destination: '/best-school-management-software', permanent: true },
  { source: '/blog/multi-tenant-saas-architecture', destination: '/multi-tenant-saas-architecture', permanent: true },
  { source: '/blog/best-hr-software-for-small-business', destination: '/best-hr-software-for-small-business', permanent: true },
  { source: '/blog/pet-care-app-development', destination: '/pet-care-marketplace-development', permanent: true },
  { source: '/blog/saas-tech-stack-2026', destination: '/saas-tech-stack-react-vs-next-js-vs-laravel', permanent: true },
  { source: '/blog/ai-customer-service-agent', destination: '/best-ai-customer-service-chatbot', permanent: true },
  { source: '/services/ai-agent-development', destination: '/ai-agent-development-services', permanent: true },
  { source: '/services/web-app-development', destination: '/web-app-development-company', permanent: true },
  { source: '/services/saas-development', destination: '/custom-saas-development-company', permanent: true },
  { source: '/build-a-website-with-cms', destination: '/how-to-build-a-website-with-cms', permanent: true },
  { source: '/best-ecommerce-website-builder-for-small-businesses', destination: '/best-ecommerce-website-builder-for-small-businesses-in-2022', permanent: true },
  { source: '/best-ecommerce-website-builder-for-small-business', destination: '/best-ecommerce-website-builder-for-small-businesses-in-2022', permanent: true },
  { source: '/mobile-apps-for-e-commerce', destination: '/mobile-apps-for-e-commerce-the-key-to-your-success', permanent: true },
  { source: '/kotlin-vs-flutter', destination: '/kotlin-vs-flutter-which-one-is-better', permanent: true },
  { source: '/best-open-source-crowdfunding-platform-in-2022', destination: '/open-source-crowdfunding-platform', permanent: true },
  { source: '/best-crowdfunding-websites-for-nonprofits', destination: '/10-best-crowdfunding-websites-for-nonprofits', permanent: true },
  { source: '/best-crowdfunding-for-nonprofits-campaign', destination: '/10-best-crowdfunding-websites-for-nonprofits', permanent: true },
  { source: '/freelancer-hiring-marketplace-development-complete-guide', destination: '/freelancer-hiring-marketplace-development', permanent: true },
  { source: '/middle-east-freelancer-marketplace-cultural-business-considerations', destination: '/middle-east-freelancer-marketplace-culture', permanent: true },
  { source: '/best-back-end-programming-languages', destination: '/boost-your-career-with-the-5-best-back-end-programming-languages-of-2023', permanent: true },
  { source: '/crowdfunding-to-ecommerce', destination: '/the-journey-from-crowdfunding-to-ecommerce-and-beyond', permanent: true },
  { source: '/best-website-builder-for-construction-company-website', destination: '/website-builder-for-construction-company', permanent: true },
  { source: '/multipurpose-cms-landing-page-website-2022', destination: '/cms-landing-page', permanent: true },
  { source: '/how-to-set-up-google-recaptcha', destination: '/how-to-add-google-recaptcha-for-your-website', permanent: true },
  { source: '/privacy-policy-2', destination: '/privacy-policy', permanent: true },
  { source: '/role-of-mobile-apps-for-ecommerce-businesses', destination: '/mobile-apps-for-e-commerce-the-key-to-your-success', permanent: true },
  { source: '/best-content-management-system-2022', destination: '/best-content-management-system', permanent: true },
  { source: '/xilancer-freelancer-platform', destination: '/products/xilancer-freelancer-marketplace-script', permanent: true },
  { source: '/our-products/tag/online-grocery', destination: '/products/grenmart-organic-grocery-ecommerce', permanent: true },
  { source: '/products/helpnest', destination: '/products/helpnest-ai-chatbot-support-script', permanent: true },
  { source: '/our-products/dizzcox-multipurpose-website-business-management-system-cms', destination: '/products/nexelit-multipurpose-website-business-management-system-cms', permanent: true },
  { source: '/our-products/multipurpose-website-and-business-cms', destination: '/products/nexelit-multipurpose-website-business-management-system-cms', permanent: true },
  { source: '/nexelit-multipurpose-website-builder', destination: '/products/nexelit-multipurpose-website-business-management-system-cms', permanent: true },
  { source: '/megamenu/grenmart', destination: '/products/grenmart-organic-grocery-ecommerce', permanent: true },
  { source: '/megamenu/botmerze', destination: '/products/botmerze-ai-chatbot-saas-ecommerce', permanent: true },
  { source: '/megamenu/nexelit-info', destination: '/products/nexelit-multipurpose-website-business-management-system-cms', permanent: true },
  { source: '/home', destination: '/', permanent: true },
];

// No exact match: the closest live page.
const closestPage: Redirect[] = [
  { source: '/blog/ai-agent-security', destination: '/ai-agent-development-services', permanent: true },
  { source: '/blog/ai-agent-for-saas', destination: '/ai-agent-development-services', permanent: true },
  { source: '/blog/ai-agent-architecture', destination: '/ai-agent-development-services', permanent: true },
  { source: '/blog/handyman-app-development', destination: '/handyman-app-script', permanent: true },
  { source: '/blog/handyman-service-app-development', destination: '/handyman-app-script', permanent: true },
  { source: '/blog/beauty-service-marketplace-development', destination: '/beauty-service-app-development', permanent: true },
  { source: '/blog/saas-pricing-models', destination: '/free-tools/saas-pricing-calculator', permanent: true },
  { source: '/blog/saas-development-cost', destination: '/custom-saas-development-company', permanent: true },
  { source: '/blog/compliance-ready-saas-guide', destination: '/how-to-build-a-saas', permanent: true },
  { source: '/best-website-builder-for-small-business-online-store', destination: '/best-ecommerce-website-builder-for-small-businesses-in-2022', permanent: true },
  { source: '/our-history', destination: '/about', permanent: true },
  { source: '/priority-support', destination: '/support-policy', permanent: true },
  { source: '/support-ticket', destination: '/support-policy', permanent: true },
  { source: '/license-info', destination: '/support-policy', permanent: true },
  { source: '/thrivedesk-support-portal-9', destination: '/support-policy', permanent: true },
  { source: '/thrivedesk-support-portal-20', destination: '/support-policy', permanent: true },
  { source: '/products', destination: '/', permanent: true },
  { source: '/our-products', destination: '/', permanent: true },
  { source: '/our-products/category/laravel', destination: '/', permanent: true },
  { source: '/mothers-days-offers', destination: '/', permanent: true },
  { source: '/mid-year-sale', destination: '/', permanent: true },
  { source: '/up-to-50-off-envato-mid-year-sale', destination: '/', permanent: true },
  { source: '/installation', destination: '/', permanent: true },
  { source: '/bfcm', destination: '/', permanent: true },
  { source: '/technical-support-', destination: '/support-policy', permanent: true },
];

export const legacyRedirects: Redirect[] = [...sameContent, ...closestPage];

// URLs that never held content worth keeping. Rewritten to /api/seo-gone (410)
// in beforeFiles, so they never reach the WordPress fallback.
export const goneSources: string[] = [
  // Table-of-contents links that lost their # (for example /-take-rate-math).
  // No real slug starts with a hyphen.
  '/:slug(-[^/]+)',
  // Old demo and plugin paths.
  '/laravel/:path*',
  '/plugins/:path*',
  // Old mega menu items and leftover pages with no replacement.
  '/keeping-donors-engaged',
  '/we-are-hiring-php',
  '/add-offer-link',
  '/black-',
  '/megamenu/dizzcox-info',
  '/megamenu/documentation-megamenu',
  '/megamenu/product-archive-featured-product',
  '/megamenu/support-ticketing',
  // Retired Buxkit product page. Docs under /docs/buxkit/ already return 410.
  // Slash form still 308-strips first, matching the other goneSources.
  '/our-products/buxkit-software-landing-platform',
  // Junk path from the report: a bare ampersand. Do not add /wp-content here:
  // the blog's theme CSS and images are served from /wp-content via vercel.json.
  '/&',
  // Junk path from the report: a bare dollar sign, raw and percent-encoded.
  '/$',
  '/%24',
  // Build files from older deploys listed in the report. Vercel answers 404 for a
  // missing /_next/static file before any afterFiles rewrite, so they are listed
  // one by one. Remove them once Search Console has validated the fix.
  '/_next/static/chunks/0-bcq1~skd20g.js',
  '/_next/static/chunks/0-hoq4mj0agey.js',
  '/_next/static/chunks/00xq.9bv0~67x.js',
  '/_next/static/chunks/01t.d92vi13pu.js',
  '/_next/static/chunks/02.9976j3fx0j.js',
  '/_next/static/chunks/033hskyy4i1lj.js',
  '/_next/static/chunks/04ecpa80-mka5.css',
  '/_next/static/chunks/04p8a5jn6pbuk.js',
  '/_next/static/chunks/07a~rwhak3o_x.js',
  '/_next/static/chunks/07hpi9h-rm8pa.js',
  '/_next/static/chunks/09qk1sw7b6k5l.css',
  '/_next/static/chunks/0j9jtp4ld8z2n.js',
  '/_next/static/chunks/0k4b~74.rv~5m.js',
  '/_next/static/chunks/0l2burlezradi.css',
  '/_next/static/chunks/0lvs1ybddliek.js',
  '/_next/static/chunks/0m_1.7s53cj4k.js',
  '/_next/static/chunks/0nlz9~p74zkzt.js',
  '/_next/static/chunks/0o63qsxded9hm.js',
  '/_next/static/chunks/0o7x4q1nl88__.js',
  '/_next/static/chunks/0qhtncj_.hx9o.js',
  '/_next/static/chunks/0seds1o7pu1-x.js',
  '/_next/static/chunks/0ta2bhcna7~d8.js',
  '/_next/static/chunks/0ty9t11t.jpyc.js',
  '/_next/static/chunks/0v45bu7235rm_.css',
  '/_next/static/chunks/11ck5v6r85lep.js',
  '/_next/static/chunks/11pkpv5gma4a1.js',
  '/_next/static/chunks/13umu_bpf2n_m.css',
  '/_next/static/chunks/14a858n__y-~u.js',
  '/_next/static/chunks/14mjm-dmg0wg8.css',
  '/_next/static/chunks/15r21ghzp~l~p.js',
  '/_next/static/chunks/15yhw2c3fku_~.js',
  '/_next/static/chunks/17k_.n5b-yd~p.css',
  '/_next/static/media/83afe278b6a6bb3c-s.p.0q-301v4kxxnr.woff2',
  '/_next/static/media/f67ad414ed34149c-s.p.0036ggltrltw4.woff2',
];
