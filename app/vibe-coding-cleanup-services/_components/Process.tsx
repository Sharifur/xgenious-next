import SectionBadge from '@/components/ui/SectionBadge';

const STEPS = [
  {
    step: '01',
    title: 'Audit',
    time: '3–5 business days',
    desc: 'Pick the audit you need. A senior engineer reads your code, database rules and live app, then writes up every issue in plain language.',
  },
  {
    step: '02',
    title: 'Ranked fix plan',
    time: 'Included',
    desc: 'Every issue is ranked by risk, with an effort estimate and a keep / fix / rebuild label, so you know exactly what to do first.',
  },
  {
    step: '03',
    title: 'Cleanup sprints',
    time: '2–4 weeks',
    desc: 'If you want us to fix it, we work in your repo at a fixed price. Your app stays live while we work, and you see progress every week.',
  },
  {
    step: '04',
    title: 'Handover',
    time: 'Final week',
    desc: 'You get tests for core flows, a staging environment, CI/CD and error monitoring, plus 30 days of support after launch.',
  },
];

export default function Process() {
  return (
    <section className="py-14 sm:py-20 lg:py-[120px] bg-[#050406]">
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-[560px]">
            <SectionBadge variant="dark" className="self-start">How It Works</SectionBadge>
            <h2 className="text-white font-semibold text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[44px] lg:leading-[52px]">
              From audit to{' '}
              <em className="font-normal italic">launch-ready</em>
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-[#b9bac0] max-w-[420px]">
            Start with an audit. Stop there if you want to fix things yourself, or let us do the cleanup with a fixed price.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((s) => (
            <li key={s.step} className="rounded-[16px] p-6 flex flex-col gap-3 border border-[#1e1e22] bg-[#0d0d12]">
              <div className="flex items-center justify-between">
                <span className="text-[#ec7161] text-[13px] font-bold tracking-[0.6px]">{s.step}</span>
                <span className="text-[12px] text-[#9ca3af]">{s.time}</span>
              </div>
              <h3 className="text-white text-[20px] leading-[28px] font-semibold">{s.title}</h3>
              <p className="text-[14px] leading-[22px] text-[#b9bac0]">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
