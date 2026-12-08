import Link from 'next/link';
import SectionBadge from '@/components/ui/SectionBadge';

export type RegionalService = 'ai' | 'saas' | 'mvp' | 'webapp' | 'mobile' | 'cleanup';

type Props = {
  /** Which service page the block is on; picks page-specific copy so pages do not share identical text. */
  service: RegionalService;
  /** Optional H2 override so each service page can use its own service keyword. */
  heading?: string;
  /** Dark theme for pages with dark neighbouring sections (AI agent page). */
  dark?: boolean;
};

type Copy = {
  intro: string;
  hours: string;
  gdpr: string;
  quotes: string;
};

const COPY: Record<RegionalService, Copy> = {
  ai: {
    intro:
      'Most of our AI agent clients are in the USA, the UK and the EU, with others in Latin America (including Brazil and Portugal) and the Middle East. We define the agent’s workflow, tools and permissions with you in writing before development starts.',
    hours:
      'We book discovery calls and agent review sessions in hours that fit your working day, and share written notes and recordings afterwards so nothing depends on everyone being online at once.',
    gdpr:
      'AI agents often read customer data. A GDPR Data Processing Agreement ships with every engagement, and we can host the knowledge base and logs in EU regions (Frankfurt or Dublin) when required.',
    quotes:
      'Ask for your AI agent quote in USD, GBP or EUR. Contracts can be signed through our UK Ltd, US Delaware C-Corp or UAE DMCC entities.',
  },
  saas: {
    intro:
      'Most of our SaaS clients are in the USA, the UK and the EU, with others in Latin America (including Brazil and Portugal) and the Middle East. Every SaaS build starts with a signed scope document, so tenants, billing and compliance requirements are agreed before the first sprint.',
    hours:
      'Sprint demos and planning calls are scheduled around your working day, with written sprint notes so founders in other time zones can review progress whenever it suits them.',
    gdpr:
      'Multi-tenant SaaS stores data for many customers. A GDPR Data Processing Agreement ships with every engagement, and tenant data can be hosted in EU regions (Frankfurt or Dublin) when your customers need it.',
    quotes:
      'We send SaaS build quotes in USD, GBP or EUR, whichever you prefer, and your legal team can sign with our UK, US or UAE entity.',
  },
  mvp: {
    intro:
      'Most of the founders we build MVPs for are in the USA, the UK and the EU, with others in Latin America (including Brazil and Portugal) and the Middle East. We cut the MVP scope with you and agree a launch date in the proposal.',
    hours:
      'Weekly MVP check-ins are planned around your working hours, and each go/no-go gate is confirmed in writing so decisions are clear across time zones.',
    gdpr:
      'Even an MVP should handle user data properly. A GDPR Data Processing Agreement ships with every engagement, and we can deploy to EU regions (Frankfurt or Dublin) from the first release.',
    quotes:
      'MVP quotes are available in USD, GBP or EUR. We can contract through our UK Ltd, US Delaware C-Corp or UAE DMCC entities.',
  },
  webapp: {
    intro:
      'Most of our custom web app clients are in the USA, the UK and the EU, with others in Latin America (including Brazil and Portugal) and the Middle East. Portals, dashboards and internal tools are scoped in a requirements workshop and signed off before design begins.',
    hours:
      'We arrange workshops and demo sessions around your team’s working day, and send a written summary after each session so stakeholders who could not attend stay informed.',
    gdpr:
      'B2B portals and internal tools hold customer and staff records. A GDPR Data Processing Agreement ships with every engagement, and the app can be hosted in EU regions (Frankfurt or Dublin) when needed.',
    quotes:
      'Tell us whether you budget in USD, GBP or EUR and we will quote in that currency. Contracts can be signed through our UK, US or UAE entities.',
  },
  mobile: {
    intro:
      'Most of our mobile app clients are in the USA, the UK and the EU, with others in Latin America (including Brazil and Portugal) and the Middle East. We agree the app scope, platforms and store submission plan in writing before development starts.',
    hours:
      'Test builds are shared through TestFlight and Play Store testing links, with calls planned around your working hours and written updates after each review.',
    gdpr:
      'Mobile apps collect personal data and need clear consent and privacy details for store review. A GDPR Data Processing Agreement ships with every engagement, and backend data can be hosted in EU regions (Frankfurt or Dublin).',
    quotes:
      'Mobile app quotes can be issued in USD, GBP or EUR, and we can sign contracts through our UK Ltd, US Delaware C-Corp or UAE DMCC entities.',
  },
  cleanup: {
    intro:
      'Most of the founders who send us AI-built apps are in the USA, the UK and the EU, with others in Latin America (including Brazil and Portugal) and the Middle East. Audit scope and price are confirmed in writing before you pay.',
    hours:
      'Audit walkthrough calls are booked in hours that fit your day, and every finding is written up in the report, so nothing depends on being online at the same time.',
    gdpr:
      'An audit means reading code and database settings that may touch user data. We sign an NDA and a GDPR Data Processing Agreement on request, and remove all access when the engagement ends.',
    quotes:
      'Audit and cleanup quotes are available in USD, GBP or EUR, and contracts can be signed through our UK Ltd, US Delaware C-Corp or UAE DMCC entities.',
  },
};

const REGIONS = [
  { name: 'USA', detail: 'US Delaware C-Corp entity' },
  { name: 'UK', detail: 'UK Ltd entity' },
  { name: 'Europe (EU)', detail: 'EU hosting regions: Frankfurt / Dublin' },
  { name: 'Latin America', detail: 'Including Brazil and Portugal' },
  { name: 'Middle East', detail: 'UAE DMCC entity, GCC payment gateways' },
];

const CARD_TITLES = {
  hours: 'Working hours that overlap',
  gdpr: 'GDPR-aware delivery',
  quotes: 'Quotes in USD, GBP or EUR',
} as const;

export default function RegionalProof({
  service,
  heading = 'Who we work with: founders and teams across the USA, UK, EU, Latin America and the Middle East',
  dark = false,
}: Props) {
  const bg = dark ? '#070b14' : '#ffffff';
  const headingColor = dark ? '#ffffff' : '#0f1112';
  const bodyColor = dark ? '#b9bac0' : '#484848';
  const cardBg = dark ? '#0f1524' : '#f5f6f8';
  const cardBorder = dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e7e7e7';
  const copy = COPY[service];
  const cards = [
    { title: CARD_TITLES.hours, body: copy.hours },
    { title: CARD_TITLES.gdpr, body: copy.gdpr },
    { title: CARD_TITLES.quotes, body: copy.quotes },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-[120px]" style={{ background: bg }} aria-labelledby="regional-proof-heading">
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14 lg:gap-[72px] items-center">
        <div className="flex flex-col items-center gap-4 text-center max-w-[820px]">
          <SectionBadge variant={dark ? 'dark' : undefined}>Who We Work With</SectionBadge>
          <h2
            id="regional-proof-heading"
            className="font-semibold text-[26px] leading-[34px] sm:text-[34px] sm:leading-[42px] lg:text-[44px] lg:leading-[52px]"
            style={{ color: headingColor }}
          >
            {heading}
          </h2>
          <p className="font-normal text-[14px] leading-[21px] sm:text-[16px] sm:leading-6 max-w-[680px]" style={{ color: bodyColor }}>
            {copy.intro}
          </p>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 w-full list-none p-0 m-0">
          {REGIONS.map((r) => (
            <li key={r.name} className="rounded-xl p-4 sm:p-5 flex flex-col gap-1.5" style={{ background: cardBg, border: cardBorder }}>
              <span className="font-semibold text-[16px] leading-[22px] sm:text-[18px] sm:leading-[26px]" style={{ color: headingColor }}>
                {r.name}
              </span>
              <span className="text-[12px] leading-[18px] sm:text-[14px] sm:leading-5" style={{ color: bodyColor }}>
                {r.detail}
              </span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full">
          {cards.map((item) => (
            <div key={item.title} className="rounded-xl p-5 sm:p-6 flex flex-col gap-3" style={{ background: cardBg, border: cardBorder }}>
              <h3 className="font-semibold text-[18px] leading-[26px] sm:text-[20px] sm:leading-[28px]" style={{ color: headingColor }}>
                {item.title}
              </h3>
              <p className="text-[14px] leading-[21px] sm:text-[15px] sm:leading-6" style={{ color: bodyColor }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-[15px] text-white transition-opacity hover:opacity-90"
          style={{ background: '#ec7161' }}
        >
          Get a quote
        </Link>
      </div>
    </section>
  );
}
