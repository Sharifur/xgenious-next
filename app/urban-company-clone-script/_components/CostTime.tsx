import Link from 'next/link';
import { COLOR, COMBO_PRICE } from '@/app/products/prohandy-on-demand-home-service-marketplace/_components/constants';
import { RAFTLABS_URL } from './copy';

export default function CostTime() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container-page px-4 sm:px-6 lg:px-0">
        <h2 className="text-[28px] sm:text-[36px] font-bold text-[#0F1112] leading-tight mb-4">
          Cost and time compared with custom development
        </h2>
        <p className="text-[15px] leading-7 text-[#484848] mb-8 max-w-[760px]">
          An Urban Company-style launch needs a customer booking flow, a professional workflow and an admin panel that can set commission and approve providers. You can commission that as a custom build, or start from ProHandy and spend the first weeks on city operations.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EC]">
          <table className="w-full min-w-[640px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-[#E5E7EC] bg-[#F8F9FB]">
                {['Path', 'What you pay', 'Time to a first city launch'].map((heading) => (
                  <th key={heading} className="px-4 py-3 font-semibold text-[#6b7280]">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-[#374151]">
              <tr className="border-b border-[#F3F4F6] align-top">
                <td className="px-4 py-3 font-medium">Custom agency build</td>
                <td className="px-4 py-3">
                  $40K–$90K for an MVP of an app like TaskRabbit (
                  <a
                    className="underline underline-offset-2"
                    href={RAFTLABS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    RaftLabs, Nov 2026
                  </a>
                  )
                </td>
                <td className="px-4 py-3">14–24 weeks</td>
              </tr>
              <tr className="align-top">
                <td className="px-4 py-3 font-medium">ProHandy</td>
                <td className="px-4 py-3">
                  ${COMBO_PRICE} Everything Bundle with both Flutter apps, plus hosting, app store accounts and any customisation
                </td>
                <td className="px-4 py-3">Days to weeks for setup</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-[15px] leading-7 text-[#484848] max-w-[760px]">
          Setup time is the software install and branding. Recruiting verified professionals in one city still takes its own calendar. For the full custom-build breakdown, read{' '}
          <Link href="/how-to-build-an-app-like-taskrabbit" className="font-semibold underline underline-offset-2" style={{ color: COLOR }}>
            how to build an app like TaskRabbit
          </Link>
          . To model commission, booking volume and payouts before launch, use the{' '}
          <Link
            href="/free-tools/home-service-marketplace-commission-calculator"
            className="font-semibold underline underline-offset-2"
            style={{ color: COLOR }}
          >
            home service marketplace commission calculator
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
