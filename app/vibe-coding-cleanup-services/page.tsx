import type { Metadata } from 'next';
import Hero from './_components/Hero';
import WhatIsCleanup from './_components/WhatIsCleanup';
import WarningSigns from './_components/WarningSigns';
import WhatWeFind from './_components/WhatWeFind';
import KeepFixRebuild from './_components/KeepFixRebuild';
import Process from './_components/Process';
import Comparison from './_components/Comparison';
import CaseStudies from './_components/CaseStudies';
import AuditMenu from './_components/AuditMenu';
import Pricing from './_components/Pricing';
import ToolsWeFix from './_components/ToolsWeFix';
import BookCall from './_components/BookCall';
import CTASection from './_components/CTASection';
import TrustedBy from '@/components/sections/TrustedBy';
import Testimonials from '@/components/sections/Testimonials';
import RegionalProof from '@/components/sections/RegionalProof';
import FAQ, { type FaqItem } from '@/components/sections/FAQ';

const faqItems: FaqItem[] = [
  {
    question: 'What is vibe coding cleanup?',
    answer: 'Vibe coding cleanup turns an app built mostly by AI tools into software that is safe to run with real users. We audit the code, fix security gaps like open database rules and exposed API keys, add tests, staging and monitoring, and rebuild only the parts that will not hold up. The goal is a launch-ready app, not a rewrite.',
  },
  {
    question: 'How much does a vibe code audit cost?',
    answer: 'For a small app, a Security Audit is $149, and the Full Audit covering security, functionality, UI/UX and responsive layout is $390. You can also book UI/UX ($99), Responsive ($79) or Functionality ($179) checks on their own. Larger apps are priced by size, confirmed before you pay. The Full Audit fee is credited toward a Cleanup Sprint.',
  },
  {
    question: 'Can you fix an app built with Lovable, Bolt or Replit?',
    answer: 'Yes. We work directly in the exported codebase, not by re-prompting the builder. Most Lovable and Bolt apps run on React with Supabase, which we know well. Typical fixes include turning on database row level security, moving secret keys server-side, locking down storage buckets and adding validation and rate limits. You keep full ownership of the code.',
  },
  {
    question: 'Do I need to rebuild my app from scratch?',
    answer: 'Usually not. Most AI-built apps have working parts worth keeping. During the audit we mark each component as keep, fix or rebuild, with the cost of each. A full rebuild only makes sense when the core data model or architecture cannot support your users, and we will tell you if fixing would cost more than rebuilding.',
  },
  {
    question: 'How long does cleanup take?',
    answer: 'An audit takes three to five business days. A Cleanup Sprint usually runs two to four weeks, depending on how many critical issues the audit finds. A Production Rebuild runs six to twelve weeks. Every engagement starts with a committed timeline in the proposal, and we keep your app live while we work.',
  },
  {
    question: 'Is AI-generated code really less secure?',
    answer: "Often, yes. Veracode's 2026 testing found that about 45% of AI coding tasks produced code with a known security flaw, across more than 150 models. Real incidents back this up: a 2025 flaw (CVE-2025-48757) left data in many Lovable apps readable by anyone because database access rules were missing. An independent review catches these before your users do.",
  },
  {
    question: 'How is this different from a normal code review or pen test?',
    answer: 'A code review checks individual changes, and a pen test attacks a running app from outside. A vibe code audit looks at the whole AI-built codebase: security, data rules, architecture, tests and how easy it is to keep changing. Then, unlike most audits, we can fix what we find with the same team at a fixed price.',
  },
  {
    question: 'What access do you need?',
    answer: 'Read access to your code repository, plus read-only access to your database project (for example Supabase) and hosting dashboard. We never need your users’ passwords. We sign an NDA on request, and all access is removed at the end of the engagement.',
  },
];

const BASE_URL = 'https://xgenious.com';
const PAGE_URL = `${BASE_URL}/vibe-coding-cleanup-services`;
const TITLE = 'Vibe Coding Cleanup Services | Fix AI-Built Apps | Xgenious';
const DESCRIPTION =
  'Fixed-price audit and cleanup for apps built with Lovable, Bolt, Cursor and Replit. We close security gaps, add tests and make your app launch-ready.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: '/vibe-coding-cleanup-services',
  },
  keywords: [
    'vibe coding cleanup services',
    'vibe code audit',
    'AI-generated code audit',
    'fix vibe coded app',
    'Lovable app production ready',
    'AI code security review',
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Xgenious',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: TITLE }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
    site: '@xgenious1',
    creator: '@xgenious1',
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'Vibe Coding Cleanup Services',
  serviceType: 'Vibe Coding Cleanup',
  description:
    'Fixed-price audits and cleanup for apps built with AI tools such as Lovable, Bolt, Cursor and Replit: security, functionality, UI/UX and responsive checks, then fixes and production hardening.',
  url: PAGE_URL,
  provider: {
    '@type': 'Organization',
    '@id': 'https://xgenious.com/#organization',
    name: 'Xgenious',
    url: 'https://xgenious.com',
  },
  areaServed: [
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Brazil' },
    { '@type': 'Country', name: 'Portugal' },
    { '@type': 'Country', name: 'Bangladesh' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Vibe Coding Cleanup Packages',
    itemListElement: [
      { '@type': 'Offer', name: 'Security Audit', price: '149', priceCurrency: 'USD', description: 'Database access rules, exposed keys, auth, storage and rate limits for one small app.' },
      { '@type': 'Offer', name: 'Functionality & Code Health Audit', price: '179', priceCurrency: 'USD', description: 'Core user flows, bugs, payments, code structure and tests for one small app.' },
      { '@type': 'Offer', name: 'UI/UX Review', price: '99', priceCurrency: 'USD', description: 'Usability, consistency and accessibility basics for one small app.' },
      { '@type': 'Offer', name: 'Responsive Check', price: '79', priceCurrency: 'USD', description: 'Mobile, tablet and desktop layout review for one small app.' },
      { '@type': 'Offer', name: 'Full Audit', price: '390', priceCurrency: 'USD', description: 'All four audits with one ranked fix plan, credited toward a Cleanup Sprint.' },
      { '@type': 'Offer', name: 'Cleanup Sprint', description: 'Fix critical issues, add tests, staging, CI/CD and monitoring. 2–4 weeks.' },
      { '@type': 'Offer', name: 'Production Rebuild', description: 'Rebuild failing modules on a production stack with data migration. 6–12 weeks.' },
    ],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://xgenious.com' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://xgenious.com/services' },
    { '@type': 'ListItem', position: 3, name: 'Vibe Coding Cleanup', item: PAGE_URL },
  ],
};

export default function VibeCodingCleanupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Hero />
      <TrustedBy title="Trusted by teams around the world" />
      <WhatIsCleanup />
      <WarningSigns />
      <WhatWeFind />
      <KeepFixRebuild />
      <Process />
      <Comparison />
      <CaseStudies />
      <AuditMenu />
      <Pricing />
      <ToolsWeFix />
      <Testimonials />
      <RegionalProof service="cleanup" heading="Who we work with: founders cleaning up AI-built apps in the USA, UK, EU, Latin America and the Middle East" />
      <BookCall />
      <FAQ faqs={faqItems} badge="Frequently Asked Questions" title="Real Questions. Real Answers." description="What founders ask before handing over an AI-built app. If yours isn't here, ask it on the call." />
      <CTASection />
    </>
  );
}
