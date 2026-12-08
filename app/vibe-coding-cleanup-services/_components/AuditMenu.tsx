import SectionBadge from '@/components/ui/SectionBadge';
import Button, { ArrowIcon } from '@/components/ui/Button';

export const AUDIT_MODULES = [
  {
    name: 'Security Audit',
    price: 149,
    covers: ['Database access rules (RLS)', 'Exposed keys and secrets', 'Auth and sessions', 'File storage', 'Rate limits'],
  },
  {
    name: 'Functionality & Code Health',
    price: 179,
    covers: ['Core user flows', 'Bugs and error handling', 'Payments and webhooks', 'Code structure', 'Test coverage'],
  },
  {
    name: 'UI/UX Review',
    price: 99,
    covers: ['Usability and flows', 'Visual consistency', 'Forms and empty states', 'Accessibility basics'],
  },
  {
    name: 'Responsive Check',
    price: 79,
    covers: ['Mobile, tablet and desktop', 'Overflow and layout breaks', 'Tap targets', 'Mobile navigation'],
  },
];

export const FULL_AUDIT_PRICE = 390;

const MODULES_TOTAL = AUDIT_MODULES.reduce((sum, m) => sum + m.price, 0);

function Check({ light = false }: { light?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-[3px]" aria-hidden>
      <circle cx="8" cy="8" r="7" stroke={light ? '#ec7161' : '#9ca3af'} strokeWidth="1.2" />
      <path d="M5 8l2 2 4-4" stroke={light ? '#ec7161' : '#6b7280'} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AuditMenu() {
  return (
    <section id="audit-menu" className="py-14 sm:py-20 lg:py-[120px] bg-white scroll-mt-24">
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col items-center text-center gap-4 max-w-[640px] mx-auto">
          <SectionBadge>Audit Menu</SectionBadge>
          <h2 className="text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[44px] lg:leading-[52px] font-semibold text-[#0F1112]">
            Pay only for{' '}
            <em className="font-medium italic">what you need checked</em>
          </h2>
          <p className="text-[16px] leading-[24px] text-[#484848]">
            Pick a single audit or get all four together. Every audit is done by a senior engineer and comes
            with a written report and a ranked fix plan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-stretch">
          {/* Individual modules */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {AUDIT_MODULES.map((m) => (
              <div key={m.name} className="rounded-[16px] border border-[#e5e7ec] bg-[#F5F6F8] p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[18px] leading-[26px] font-semibold text-[#0F1112]">{m.name}</h3>
                  <span className="text-[26px] leading-[30px] font-semibold text-[#0F1112]">${m.price}</span>
                </div>
                <ul className="flex flex-col gap-2 flex-1">
                  {m.covers.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-[14px] leading-[21px] text-[#2f2f2f]">
                      <Check />
                      {c}
                    </li>
                  ))}
                </ul>
                <Button href="#booking" variant="outline" size="sm" icon={<ArrowIcon />} className="self-start">
                  Book this audit
                </Button>
              </div>
            ))}
          </div>

          {/* Full audit bundle */}
          <div className="relative rounded-[16px] bg-[#050608] p-7 flex flex-col gap-5 order-first lg:order-none">
            <span
              className="absolute top-6 right-6 px-3 py-1 rounded-full font-bold text-white text-[11px] leading-none"
              style={{ background: '#ec7161', letterSpacing: 0.45 }}
            >
              Most popular
            </span>
            <p className="text-[18px] leading-[27px] font-medium text-[#ec7161]">Full Audit</p>
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <span className="text-[44px] leading-[48px] font-semibold text-white">${FULL_AUDIT_PRICE}</span>
                <span className="text-[16px] text-[#6b7280] line-through">${MODULES_TOTAL}</span>
              </div>
              <span className="text-[13px] text-[#9ca3af]">
                All four audits. Save ${MODULES_TOTAL - FULL_AUDIT_PRICE}.
              </span>
            </div>
            <ul className="flex flex-col gap-2.5 border-t border-white/10 pt-5 flex-1">
              {[
                ...AUDIT_MODULES.map((m) => m.name),
                'How issues connect across areas',
                'One ranked fix plan with effort estimates',
                '45-minute walkthrough call',
                '100% of the fee credited toward a Cleanup Sprint',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] leading-[21px] text-[#d1d5db]">
                  <Check light />
                  {item}
                </li>
              ))}
            </ul>
            <Button href="#booking" variant="coral" icon={<ArrowIcon />} className="w-full justify-center">
              Book the Full Audit
            </Button>
          </div>
        </div>

        <p className="text-[14px] leading-[22px] text-[#6b7280] text-center max-w-[680px] mx-auto">
          Prices are for one small app: one code repository with up to about 15 screens or pages. Bigger apps
          are priced by size, and we confirm the price before you pay. Results in 3–5 business days.
        </p>
      </div>
    </section>
  );
}
