import SectionBadge from '@/components/ui/SectionBadge';

const STATS = [
  {
    value: '~45%',
    label: 'of AI coding tasks produced code with a known security flaw',
    source: 'Veracode 2026 GenAI Code Security Report',
    href: 'https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk',
  },
  {
    value: '9.3',
    label: 'CVSS score of CVE-2025-48757, missing database access rules in Lovable-built apps',
    source: 'NIST National Vulnerability Database',
    href: 'https://nvd.nist.gov/vuln/detail/CVE-2025-48757',
  },
];

export default function WhatIsCleanup() {
  return (
    <section className="py-14 sm:py-20 lg:py-[100px] bg-white">
      <div className="container-page px-4 sm:px-6 lg:px-0 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-start">
        <div className="flex flex-col gap-4">
          <SectionBadge className="self-start">What Is Vibe Coding Cleanup?</SectionBadge>
          <h2 className="text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[44px] lg:leading-[52px] font-semibold text-[#0F1112]">
            From working demo to{' '}
            <em className="font-medium italic">launch-ready product</em>
          </h2>
          <p className="text-[16px] sm:text-[18px] leading-[28px] text-[#2f2f2f]">
            <strong>Vibe coding cleanup</strong> is the work of making an app built mostly by AI tools safe
            and stable enough for real users. An engineer audits the AI-generated code, fixes security gaps
            such as missing database access rules and exposed keys, adds tests and monitoring, and rebuilds
            only the parts that will not scale.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {STATS.map((s) => (
            <div key={s.value} className="rounded-[16px] border border-[#e5e7ec] bg-[#F5F6F8] p-6 flex flex-col gap-2">
              <span className="text-[40px] leading-[44px] font-semibold text-[#ec7161]">{s.value}</span>
              <p className="text-[15px] leading-[23px] text-[#2f2f2f]">{s.label}</p>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-[#6b7280] underline underline-offset-2 hover:text-[#ec7161] transition-colors self-start"
              >
                Source: {s.source}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
