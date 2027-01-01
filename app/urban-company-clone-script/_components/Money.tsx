import Link from 'next/link';
import { COLOR } from '@/app/products/prohandy-on-demand-home-service-marketplace/_components/constants';
import { BUSINESS_STANDARD_URL, INC42_URL, URBAN_COMPANY_VERIFY_URL } from './copy';

const FACTS = [
  {
    text: 'Customers may pay a convenience fee, and professionals pay commissions and platform fees. Urban Company\'s commissions and fees were 28.3% of service professionals\' average gross earnings in the nine months to December 2025. That figure is not the company\'s overall take rate.',
    source: 'Inc42, 4 Sep 2026',
    href: INC42_URL,
  },
  {
    text: 'In FY26, net transaction value was ₹4,290 crore and revenue from operations was ₹1,556 crore.',
    source: 'Business Standard, 8 May 2026',
    href: BUSINESS_STANDARD_URL,
  },
  {
    text: 'It verifies professionals, including ID documents and past work.',
    source: 'Urban Company blog',
    href: URBAN_COMPANY_VERIFY_URL,
  },
];

export default function Money() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container-page px-4 sm:px-6 lg:px-0 max-w-[860px]">
        <h2 className="text-[28px] sm:text-[36px] font-bold text-[#0F1112] leading-tight mb-8">How Urban Company makes money</h2>
        <ul className="flex flex-col gap-4">
          {FACTS.map((fact) => (
            <li key={fact.href} className="rounded-2xl border border-[#E5E7EC] p-5">
              <p className="text-[15px] leading-7 text-[#484848]">{fact.text}</p>
              <p className="mt-2 text-[13px] text-[#6b7280]">
                Source:{' '}
                <a href={fact.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {fact.source}
                </a>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/urban-company-business-model" className="text-[15px] font-semibold underline underline-offset-2" style={{ color: COLOR }}>
            Read the full Urban Company business model
          </Link>
        </p>
      </div>
    </section>
  );
}
