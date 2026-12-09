import Button, { ArrowIcon } from '@/components/ui/Button';
import HeroAuditPreview from './HeroAuditPreview';

const TOOLS = [
  { name: 'Lovable', logo: '/tool-logos/lovable.svg' },
  { name: 'Bolt', logo: '/tool-logos/bolt.svg' },
  { name: 'Cursor', logo: '/tool-logos/cursor.svg' },
  { name: 'Replit', logo: '/tool-logos/replit.svg' },
  { name: 'v0', logo: '/tool-logos/v0.svg' },
  { name: 'Base44', logo: '/tool-logos/base44.png' },
  { name: 'Claude Code', logo: '/tech-logos/claude.svg' },
  { name: 'Copilot', logo: '/tool-logos/github-copilot.svg' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#eeeee8] pt-[120px] pb-[90px] sm:pt-[140px] sm:pb-[100px] lg:pt-[160px] lg:pb-[120px]">
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col items-center text-center gap-6 sm:gap-8">

        {/* Proof pill */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-[99px] border border-[#d1d5db] bg-white/60 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#ec7161]" aria-hidden />
          <span className="font-normal text-[#374151] text-[12px] sm:text-[14px] leading-5">
            Senior engineers building production software since 2017
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col items-center gap-4 sm:gap-6 w-full">
          <h1 className="text-[#181818] font-bold text-[36px] leading-[44px] sm:text-[52px] sm:leading-[60px] lg:text-[72px] lg:leading-[80px]">
            Vibe Coding Cleanup Services{' '}
            <br className="hidden sm:block" />
            <em className="font-semibold italic">for AI-Built Apps</em>
          </h1>
          <p className="text-[#2f2f2f] font-normal text-[15px] sm:text-[17px] lg:text-[18px] leading-[24px] sm:leading-[26px] lg:leading-[27px] max-w-[560px] sm:max-w-[640px]">
            Your AI-built app works. We make it safe to launch. Fixed-price audits from $79, then we fix
            security gaps, broken flows and messy code, and keep everything that already works.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-row items-center justify-center gap-3 sm:gap-[17px] flex-wrap">
          <Button href="#audit-menu" variant="coral" icon={<ArrowIcon />}>
            See Audit Prices
          </Button>
          <Button href="#booking" variant="outline" icon={<ArrowIcon />}>
            Book a Free Call
          </Button>
        </div>

        {/* Tools */}
        <div className="flex flex-col items-center gap-3 pt-2">
          <span className="text-[13px] text-[#6b7280]">We clean up apps built with</span>
          <ul className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-[720px]">
            {TOOLS.map((tool) => (
              <li
                key={tool.name}
                className="inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 sm:py-2 rounded-full bg-white border border-[#e5e7ec] text-[13px] sm:text-[14px] font-medium text-[#2f2f2f] shadow-[0_1px_2px_rgba(15,17,18,0.04)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tool.logo}
                  alt=""
                  width={20}
                  height={20}
                  decoding="async"
                  className="w-5 h-5 object-contain flex-shrink-0"
                />
                {tool.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Animated audit report */}
        <HeroAuditPreview />
      </div>
    </section>
  );
}
