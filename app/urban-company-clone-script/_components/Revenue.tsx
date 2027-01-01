import Link from 'next/link';
import { COLOR } from '@/app/products/prohandy-on-demand-home-service-marketplace/_components/constants';

const STREAMS = [
  {
    title: 'Commission per booking',
    body: 'The core Urban Company-style take is a share of each completed job. In ProHandy the admin sets commission platform-wide, per category or per provider, so cleaning and appliance repair can carry different rates.',
    supported: 'Supported in ProHandy',
  },
  {
    title: 'Customer fees',
    body: 'Urban Company customers may pay a convenience fee on a booking. ProHandy Regular licence buyers can charge their customers for the services they book. A separate Urban Company-style convenience-fee module is not listed on the product page.',
    supported: 'You can charge customers; no dedicated convenience-fee module is listed',
  },
  {
    title: 'Featured listings',
    body: 'Professionals can pay to be featured in the catalogue. That is extra marketplace revenue on top of commission, without changing the customer price of the service.',
    supported: 'Supported in ProHandy',
  },
  {
    title: 'Credits for job offers',
    body: 'When a customer posts a job, professionals send offers with a cover letter. ProHandy includes a credit system for those job offers, so quoting can be a paid action.',
    supported: 'Supported in ProHandy',
  },
  {
    title: 'Withdrawal fees',
    body: 'Professionals request withdrawals from their wallet. The admin can set a withdrawal fee, which is another way a local marketplace can cover payout costs.',
    supported: 'Supported in ProHandy',
  },
];

export default function Revenue() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container-page px-4 sm:px-6 lg:px-0">
        <h2 className="text-[28px] sm:text-[36px] font-bold text-[#0F1112] leading-tight mb-4">
          Business model and revenue streams
        </h2>
        <p className="text-[15px] leading-7 text-[#484848] mb-8 max-w-[760px]">
          An Urban Company-style marketplace usually earns from both sides of a booking, then adds extra lines once supply is stable. Urban Company also sells customer memberships, tools and consumables to professionals, Native products, and runs an international business. Those extra lines are described in the{' '}
          <Link href="/urban-company-business-model" className="font-semibold underline underline-offset-2" style={{ color: COLOR }}>
            Urban Company business model
          </Link>
          . For a wider list of marketplace revenue models, see{' '}
          <Link href="/monetization-models-for-home-service-marketplace" className="font-semibold underline underline-offset-2" style={{ color: COLOR }}>
            monetization models for a home service marketplace
          </Link>
          .
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STREAMS.map((stream) => (
            <li key={stream.title} className="rounded-2xl border border-[#E5E7EC] p-5">
              <h3 className="text-[16px] font-bold text-[#0F1112] mb-2">{stream.title}</h3>
              <p className="text-[15px] leading-7 text-[#484848]">{stream.body}</p>
              <p className="mt-3 text-[13px] font-semibold text-[#059669]">{stream.supported}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[15px] leading-7 text-[#484848] max-w-[760px]">
          ProHandy does not include customer memberships or provider subscription plans. Provider subscription plans are on the roadmap. Start with commission, then add featured listings, job-offer credits and a withdrawal fee if those fit your city.
        </p>
      </div>
    </section>
  );
}
