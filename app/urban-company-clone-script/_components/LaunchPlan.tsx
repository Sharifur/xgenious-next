import Link from 'next/link';
import { COLOR, COMBO_PRICE } from '@/app/products/prohandy-on-demand-home-service-marketplace/_components/constants';
import { URBAN_COMPANY_VERIFY_URL } from './copy';

const STEPS: { n: string; title: string; text: string; href?: string; label?: string }[] = [
  {
    n: '1',
    title: 'Pick one city and a short service menu',
    text: 'Launch in one city with a handful of fixed-price services you can fulfil, such as cleaning, AC service or basic repairs. Add more categories after the first bookings are reliable.',
  },
  {
    n: '2',
    title: 'Set fixed prices and add-ons',
    text: 'Give each service a listed price and paid add-ons. Customers should be able to book without asking for a quote. Keep custom work on the job-post flow.',
  },
  {
    n: '3',
    title: 'Recruit and verify professionals',
    text: 'Collect identity documents and approve each professional in the admin panel before they go live.',
    href: '/onboard-service-providers-guide',
    label: 'How to onboard service providers',
  },
  {
    n: '4',
    title: 'Set commission and the withdrawal fee',
    text: 'Set commission platform-wide, or per category or per provider. Then set the withdrawal fee professionals pay when they cash out. Model the take with the commission calculator before you publish prices.',
    href: '/free-tools/home-service-marketplace-commission-calculator',
    label: 'Home service marketplace commission calculator',
  },
  {
    n: '5',
    title: 'Install and brand',
    text: `Install ProHandy on PHP 8.0+ and MySQL (cPanel compatible; installation is free). Brand the web platform, then use the $${COMBO_PRICE} Everything Bundle if you need the latest Flutter customer and provider apps.`,
  },
  {
    n: '6',
    title: 'Publish the Android apps on Google Play',
    text: 'The demo mobile apps are on Google Play. Publish your customer and provider Android apps there before you send paid traffic.',
  },
  {
    n: '7',
    title: 'Launch and measure',
    text: 'Open bookings in that first city, watch completed jobs, commission collected and professional withdrawals, then expand the menu or the next area only after supply holds.',
    href: '/how-to-start-a-handyman-marketplace',
    label: 'How to start a handyman marketplace',
  },
];

export default function LaunchPlan() {
  return (
    <section className="py-16 sm:py-20" style={{ background: '#F5F6F8' }}>
      <div className="container-page px-4 sm:px-6 lg:px-0 max-w-[800px]">
        <h2 className="text-[28px] sm:text-[36px] font-bold text-[#0F1112] leading-tight mb-4">
          Launch steps for an Urban Company-style marketplace
        </h2>
        <p className="text-[15px] leading-7 text-[#484848] mb-8">
          A local Urban Company-style launch starts with one city, a short fixed-price menu and verified professionals, then commission and payout rules.
        </p>
        <ol className="flex flex-col gap-4">
          {STEPS.map((step) => (
            <li key={step.n} className="rounded-2xl bg-white border border-[#E5E7EC] p-5">
              <p className="text-[16px] font-bold text-[#0F1112] mb-2">
                {step.n}. {step.title}
              </p>
              <p className="text-[15px] leading-7 text-[#484848]">
                {step.text}
                {step.n === '3' ? (
                  <>
                    {' '}
                    Urban Company also verifies professionals, including ID documents and past work (
                    <a href={URBAN_COMPANY_VERIFY_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      Urban Company blog
                    </a>
                    ).
                  </>
                ) : null}
              </p>
              {step.href ? (
                <Link href={step.href} className="mt-2 inline-block text-[14px] font-semibold underline underline-offset-2" style={{ color: COLOR }}>
                  {step.label}
                </Link>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
