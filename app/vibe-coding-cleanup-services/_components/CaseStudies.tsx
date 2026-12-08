import Image from 'next/image';
import Link from 'next/link';
import SectionBadge from '@/components/ui/SectionBadge';

const CASES = [
  {
    title: 'Multi-Tenant eCommerce SaaS',
    description: 'One Laravel codebase running 50+ independent stores with custom domains, isolated tenant data and 19+ payment gateways.',
    tags: ['Multi-Tenant', 'SaaS', 'Payments'],
    href: '/case-studies/multi-tenant-ecommerce-saas',
    image: '/site-images/case-studies/04-multi-tenant-ecommerce.svg',
  },
  {
    title: 'AI-Powered Customer Support SaaS',
    description: 'A self-hostable support platform with AI chatbots, ticketing and Stripe billing, built for clients to run in production.',
    tags: ['AI / LLM', 'SaaS', 'Stripe'],
    href: '/case-studies/ai-support-saas-platform',
    image: '/site-images/case-studies/01-ai-chatbot.svg',
  },
  {
    title: 'Freelance Marketplace Platform',
    description: 'Escrow payments, bidding, disputes, real-time chat and Flutter mobile apps, shipped and running at scale.',
    tags: ['Marketplace', 'Escrow', 'Flutter'],
    href: '/case-studies/freelancer-marketplace-platform',
    image: '/site-images/case-studies/03-freelance-marketplace.svg',
  },
];

export default function CaseStudies() {
  return (
    <section className="py-14 sm:py-20 lg:py-[120px]" style={{ background: '#F5F6F8' }}>
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-[560px]">
            <SectionBadge className="self-start">What We Ship</SectionBadge>
            <h2 className="text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[44px] lg:leading-[52px] font-semibold text-[#0F1112]">
              Production systems we{' '}
              <em className="font-medium italic">build and run</em>
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-[#484848] max-w-[420px]">
            The same team that audits your app builds and maintains these platforms. We know what
            production-ready looks like because we ship it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CASES.map((cs) => (
            <Link
              key={cs.href}
              href={cs.href}
              className="group flex flex-col rounded-[16px] bg-white overflow-hidden border border-[#e5e7ec] transition-shadow duration-200 hover:shadow-[0_8px_30px_rgba(15,17,18,0.08)]"
            >
              <div className="bg-[#eef0f6] p-6 flex items-center justify-center">
                <Image
                  src={cs.image}
                  alt={cs.title}
                  width={480}
                  height={360}
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="w-full h-auto rounded-lg object-contain"
                />
              </div>
              <div className="flex flex-col gap-3 p-6 flex-1">
                <div className="flex flex-wrap gap-2">
                  {cs.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#6b7280] bg-[#f5f6f8] border border-[#e5e7ec]">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-[19px] leading-[27px] font-semibold text-[#0F1112] group-hover:text-[#ec7161] transition-colors">
                  {cs.title}
                </h3>
                <p className="text-[14px] leading-[22px] text-[#484848] flex-1">{cs.description}</p>
                <span className="text-[14px] font-semibold text-[#0F1112] group-hover:text-[#ec7161] transition-colors">
                  Read case study →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
