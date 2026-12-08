import SectionBadge from '@/components/ui/SectionBadge';

const COLUMNS = [
  {
    label: 'Keep',
    color: '#16a34a',
    bg: '#ecfdf3',
    desc: 'Screens, flows and logic that work and are safe stay exactly as they are. You don’t pay to rebuild them.',
    examples: ['UI that users already like', 'Working integrations', 'Clean data models'],
  },
  {
    label: 'Fix',
    color: '#ec7161',
    bg: '#FFE8E1',
    desc: 'Most issues are fixable in place: security rules, secrets, validation, broken flows and missing tests.',
    examples: ['Database access rules', 'Keys moved server-side', 'Auth and webhook bugs'],
  },
  {
    label: 'Rebuild',
    color: '#0F1112',
    bg: '#eef0f3',
    desc: 'Only parts that cannot support real users get rebuilt, and we tell you upfront if rebuilding costs less than fixing.',
    examples: ['Data models that can’t scale', 'Tangled core modules', 'Missing multi-tenancy'],
  },
];

export default function KeepFixRebuild() {
  return (
    <section className="py-14 sm:py-20 lg:py-[120px]" style={{ background: '#F5F6F8' }}>
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col items-center text-center gap-4 max-w-[640px] mx-auto">
          <SectionBadge>Keep, Fix or Rebuild</SectionBadge>
          <h2 className="text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[44px] lg:leading-[52px] font-semibold text-[#0F1112]">
            We don&apos;t rewrite{' '}
            <em className="font-medium italic">what already works</em>
          </h2>
          <p className="text-[16px] leading-[24px] text-[#484848]">
            Every part of your app gets one of three labels in the audit, with the cost of each, so you decide where the money goes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COLUMNS.map((col) => (
            <div key={col.label} className="rounded-[16px] bg-white border border-[#e5e7ec] p-6 sm:p-7 flex flex-col gap-4">
              <span
                className="self-start px-3 py-1 rounded-full text-[13px] font-semibold"
                style={{ background: col.bg, color: col.color }}
              >
                {col.label}
              </span>
              <p className="text-[15px] leading-[24px] text-[#2f2f2f]">{col.desc}</p>
              <ul className="flex flex-col gap-2 border-t border-[#e5e7ec] pt-4 mt-auto">
                {col.examples.map((ex) => (
                  <li key={ex} className="flex items-center gap-2 text-[14px] text-[#484848]">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: col.color }} aria-hidden />
                    {ex}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
