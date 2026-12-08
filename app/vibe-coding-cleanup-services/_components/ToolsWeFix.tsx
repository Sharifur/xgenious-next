import SectionBadge from '@/components/ui/SectionBadge';

const TOOLS = [
  { name: 'Lovable', stack: 'React, Vite, Supabase', note: 'Database rules and exposed keys are the most common gaps.' },
  { name: 'Bolt', stack: 'React, Next.js, Supabase', note: 'Fast prototypes that often skip validation and error handling.' },
  { name: 'Cursor', stack: 'Any stack in your repo', note: 'Code drifts as features pile up; tests usually lag behind.' },
  { name: 'Replit', stack: 'Node, Python, Postgres', note: 'Deployments and secrets need moving to production hosting.' },
  { name: 'v0', stack: 'Next.js, React, Tailwind', note: 'Polished UI that needs a real backend, auth and data rules.' },
  { name: 'Base44', stack: 'React, managed backend', note: 'Permissions and data export need checking before launch.' },
  { name: 'Claude Code', stack: 'Any stack in your repo', note: 'Large changes land quickly; architecture review keeps them safe.' },
  { name: 'GitHub Copilot', stack: 'Any stack in your repo', note: 'Suggested code can carry insecure patterns and stale packages.' },
];

export default function ToolsWeFix() {
  return (
    <section className="py-14 sm:py-20 lg:py-[120px] bg-white">
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-[560px]">
            <SectionBadge className="self-start">Tools We Work With</SectionBadge>
            <h2 className="text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[44px] lg:leading-[52px] font-semibold text-[#0F1112]">
              Built with any AI tool?{' '}
              <em className="font-medium italic">We can clean it up.</em>
            </h2>
          </div>
          <p className="text-[15px] leading-[24px] text-[#484848] max-w-[420px]">
            We work directly in your exported code, not by re-prompting the builder. You keep full ownership
            of the code and your accounts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOLS.map((t) => (
            <div key={t.name} className="rounded-[16px] border border-[#e5e7ec] p-6 flex flex-col gap-2">
              <h3 className="text-[18px] leading-[26px] font-semibold text-[#0F1112]">{t.name}</h3>
              <span className="text-[12px] font-medium text-[#ec7161]">{t.stack}</span>
              <p className="text-[14px] leading-[22px] text-[#484848]">{t.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
