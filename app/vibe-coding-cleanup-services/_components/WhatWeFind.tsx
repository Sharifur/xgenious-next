import SectionBadge from '@/components/ui/SectionBadge';

const ISSUES = [
  {
    problem: 'Database access rules off or set to allow everyone',
    fix: 'We turn on row level security and write owner-only policies for every table that holds user data.',
    area: 'Security',
  },
  {
    problem: 'Secret keys shipped to the browser',
    fix: 'Service-role, Stripe and OpenAI keys move to server functions, and leaked keys get rotated.',
    area: 'Security',
  },
  {
    problem: 'Public file storage',
    fix: 'User uploads move to private buckets with short-lived signed links.',
    area: 'Security',
  },
  {
    problem: 'No server-side validation or rate limits',
    fix: 'Inputs are checked on the server, and login, signup and AI endpoints get rate limits.',
    area: 'Security',
  },
  {
    problem: 'Broken auth, sessions and payment webhooks',
    fix: 'We fix sign-in edge cases, password resets and Stripe webhook handling so access matches what people paid for.',
    area: 'Functionality',
  },
  {
    problem: 'Hallucinated or abandoned packages',
    fix: 'We remove packages that don’t exist or aren’t maintained, and update the ones with known vulnerabilities.',
    area: 'Code health',
  },
  {
    problem: 'Layouts that break on phones and tablets',
    fix: 'We test real screen sizes and fix overflow, tap targets and navigation on mobile.',
    area: 'Responsive',
  },
  {
    problem: 'No tests, no error tracking',
    fix: 'Core flows get automated tests, and errors are tracked so you hear about bugs before users do.',
    area: 'Code health',
  },
];

export default function WhatWeFind() {
  return (
    <section className="py-14 sm:py-20 lg:py-[120px] bg-white">
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-[560px]">
            <SectionBadge className="self-start">What We Find</SectionBadge>
            <h2 className="text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[44px] lg:leading-[52px] font-semibold text-[#0F1112]">
              The problems AI tools{' '}
              <em className="font-medium italic">leave behind</em>
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-[#484848] max-w-[420px]">
            These show up in most apps built with Lovable, Bolt, Cursor or Replit. Each one comes with a
            clear fix in your audit report.
          </p>
        </div>

        <div className="rounded-[16px] border border-[#e5e7ec] overflow-hidden">
          <div className="hidden md:grid grid-cols-[1fr_1.4fr_140px] bg-[#F5F6F8] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#6b7280]">
            <span>What we find</span>
            <span>How we fix it</span>
            <span>Audit area</span>
          </div>
          {ISSUES.map((issue, i) => (
            <div
              key={issue.problem}
              className={`grid grid-cols-1 md:grid-cols-[1fr_1.4fr_140px] gap-2 md:gap-6 px-6 py-5 ${i > 0 ? 'border-t border-[#e5e7ec]' : ''}`}
            >
              <h3 className="text-[16px] leading-[24px] font-semibold text-[#0F1112]">{issue.problem}</h3>
              <p className="text-[14px] leading-[22px] text-[#484848]">{issue.fix}</p>
              <span className="self-start px-2.5 py-1 rounded-full text-[12px] font-medium text-[#F26B4E] bg-[#FFE8E1]">
                {issue.area}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
