import type { Metadata } from 'next';
import Link from 'next/link';
import SectionBadge from '@/components/ui/SectionBadge';
import BookingCTA from '@/components/sections/BookingCTA';
import { JsonLd, ORG, ORG_ID, crumbs } from '@/components/JsonLd';

export const metadata: Metadata = {
  alternates: { canonical: '/services' },
  title: { absolute: 'Services — Custom SaaS, Web App, Mobile App & AI Agent Development | Xgenious' },
  description:
    'Xgenious services: custom SaaS development, SaaS MVP development, custom web app development, mobile app development (iOS, Android, Flutter) and AI agent development. Get a quote for your project.',
};

type Card = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  cta: string;
};

const SERVICES: Card[] = [
  {
    title: 'Custom SaaS Development',
    description:
      'From-scratch SaaS products — multi-tenant architecture, subscription billing, and GDPR & HIPAA-ready foundations, built by a team that runs its own SaaS.',
    tags: ['Multi-Tenant', 'Subscription Billing', 'Next.js / Laravel'],
    href: '/custom-saas-development-company',
    cta: 'Explore Custom SaaS Development',
  },
  {
    title: 'SaaS MVP Development',
    description:
      'Working SaaS MVPs in 6–10 weeks with production-grade code that scales — not throwaway prototype code you will rewrite in six months.',
    tags: ['MVP', 'Rapid Launch', 'Fixed Scope'],
    href: '/saas-mvp-development',
    cta: 'Explore SaaS MVP Development',
  },
  {
    title: 'Custom Web App Development',
    description:
      'Custom web apps for B2B portals, internal tools, and enterprise platforms — built around your workflow with React, Next.js, Laravel and PostgreSQL.',
    tags: ['B2B Portals', 'Internal Tools', 'Enterprise'],
    href: '/web-app-development-company',
    cta: 'Explore Web App Development',
  },
  {
    title: 'Mobile App Development',
    description:
      'Custom iOS, Android and Flutter apps shipped to the App Store and Play Store, from MVP to enterprise, with GDPR-ready architecture from day one.',
    tags: ['iOS', 'Android', 'Flutter'],
    href: '/mobile-app-development',
    cta: 'Explore Mobile App Development',
  },
  {
    title: 'AI Agent Development',
    description:
      'Custom AI agents, RAG pipelines, multi-agent workflows and LLM integrations — production-grade agents connected to your tools, with support across e-commerce, SaaS, healthcare, finance and more.',
    tags: ['AI Agents', 'RAG', 'LLM Integrations'],
    href: '/ai-agent-development-services',
    cta: 'Explore AI Agent Development',
  },
  {
    title: 'Vibe Coding Cleanup',
    description:
      'Fixed-price audits and cleanup for apps built with Lovable, Bolt, Cursor and Replit — security, functionality, UI/UX and responsive checks, then fixes that make your AI-built app launch-ready.',
    tags: ['Code Audit', 'Security', 'AI-Built Apps'],
    href: '/vibe-coding-cleanup-services',
    cta: 'Explore Vibe Coding Cleanup',
  },
];

const CASE_STUDIES: Card[] = [
  {
    title: 'AI-Powered Customer Support SaaS Platform',
    description: 'Self-hostable, multi-tenant Laravel support platform with semantic AI chatbots, ticketing and Stripe billing.',
    tags: ['AI / LLM', 'SaaS'],
    href: '/case-studies/ai-support-saas-platform',
    cta: 'Read Case Study',
  },
  {
    title: 'Multi-Tenant eCommerce SaaS',
    description: 'A single Laravel instance powering 50+ independent online stores with custom domains and 19+ payment gateways.',
    tags: ['eCommerce', 'SaaS'],
    href: '/case-studies/multi-tenant-ecommerce-saas',
    cta: 'Read Case Study',
  },
  {
    title: 'Beauty Room Booking App with Smart Access',
    description: 'Flutter mobile platform for beauty professionals to book treatment rooms with smart lock access and Stripe payments.',
    tags: ['Flutter', 'Mobile'],
    href: '/case-studies/beauty-room-booking-app',
    cta: 'Read Case Study',
  },
];

function HubCard({ card }: { card: Card }) {
  return (
    <Link
      href={card.href}
      className="group flex flex-col gap-4 rounded-[20px] border border-[#e5e7ec] bg-white p-6 sm:p-8 transition-shadow duration-200 hover:shadow-[0_8px_30px_rgba(15,17,18,0.08)]"
    >
      <div className="flex flex-wrap gap-2">
        {card.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#6b7280] bg-[#f5f6f8] border border-[#e5e7ec]"
          >
            {tag}
          </span>
        ))}
      </div>
      <h3 className="text-[20px] font-semibold text-[#0F1112] leading-[28px] group-hover:text-[#ec7161] transition-colors duration-200">
        {card.title}
      </h3>
      <p className="text-[14px] text-[#6b7280] leading-[22px] flex-1">{card.description}</p>
      <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#0F1112] group-hover:text-[#ec7161] transition-colors duration-200 mt-2">
        {card.cta}
        <svg width="14" height="14" viewBox="0 0 15 15" fill="none" className="transition-transform duration-200 group-hover:translate-x-0.5">
          <path d="M2.5 7.5h10M8.5 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </Link>
  );
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        graph={[
          {
            '@type': 'CollectionPage',
            '@id': 'https://xgenious.com/services#webpage',
            name: 'Services',
            url: 'https://xgenious.com/services',
            isPartOf: { '@type': 'WebSite', url: 'https://xgenious.com' },
            publisher: { '@id': ORG_ID },
          },
          {
            '@type': 'ItemList',
            itemListElement: SERVICES.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: s.title,
              url: `https://xgenious.com${s.href}`,
            })),
          },
          ORG,
          crumbs([
            ['Home', '/'],
            ['Services', '/services'],
          ]),
        ]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="pt-[120px] sm:pt-[160px] pb-16 sm:pb-20 bg-white">
        <div className="container-page px-4 sm:px-6 lg:px-0">
          <div className="flex flex-col gap-5 max-w-[720px]">
            <SectionBadge className="self-start">Services</SectionBadge>
            <h1 className="text-[36px] leading-[44px] sm:text-[52px] sm:leading-[60px] lg:text-[60px] lg:leading-[68px] font-semibold text-[#0F1112] tracking-[-0.01em]">
              Software Development Services{' '}
              <em className="font-medium italic">for SaaS, Web, Mobile &amp; AI</em>
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[28px] text-[#484848] max-w-[560px]">
              From a first MVP to a production SaaS platform, a custom web or mobile app, or an AI agent
              that runs your workflow — Xgenious builds it end to end with published scope and a
              committed delivery date.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#ec7161] px-6 py-3 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                Get a quote
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center rounded-full border border-[#0F1112] px-6 py-3 text-[14px] font-semibold text-[#0F1112] transition-colors hover:bg-[#f5f6f8]"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services grid ───────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20" style={{ background: '#F5F6F8' }}>
        <div className="container-page px-4 sm:px-6 lg:px-0">
          <h2 className="text-[28px] leading-[36px] sm:text-[36px] sm:leading-[44px] font-semibold text-[#0F1112] mb-8 sm:mb-10">
            What We Build
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <HubCard key={s.href} card={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Case studies ────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-page px-4 sm:px-6 lg:px-0">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8 sm:mb-10">
            <h2 className="text-[28px] leading-[36px] sm:text-[36px] sm:leading-[44px] font-semibold text-[#0F1112]">
              Featured Case Studies
            </h2>
            <Link href="/case-studies" className="text-[14px] font-semibold text-[#ec7161] hover:underline">
              All case studies →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((c) => (
              <HubCard key={c.href} card={c} />
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
