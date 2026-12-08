import SectionBadge from '@/components/ui/SectionBadge';

type Cell = boolean | string;

const COLUMNS = ['Xgenious cleanup', 'Freelance gig', 'Full rewrite'];

const ROWS: { label: string; values: [Cell, Cell, Cell] }[] = [
  { label: 'Fixed, published audit price', values: [true, 'Varies', false] },
  { label: 'Written report with ranked fix plan', values: [true, 'Rarely', false] },
  { label: 'Fixes included, not just findings', values: [true, true, true] },
  { label: 'Keeps the parts that already work', values: [true, true, false] },
  { label: 'Tests, staging and CI/CD at handover', values: [true, 'Rarely', true] },
  { label: 'Post-launch support', values: ['30 days+', 'Rarely', 'Varies'] },
  { label: 'Team that runs its own SaaS products', values: [true, false, 'Varies'] },
  { label: 'Typical time to launch-ready', values: ['2–5 weeks', 'Unclear', '3–6 months'] },
];

function CellValue({ value, highlight }: { value: Cell; highlight: boolean }) {
  if (value === true) {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-label="Yes" role="img">
        <circle cx="10" cy="10" r="9" fill={highlight ? '#ec7161' : '#16a34a'} />
        <path d="M6 10l2.5 2.5L14 7" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (value === false) {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-label="No" role="img">
        <circle cx="10" cy="10" r="9" stroke="#d1d5db" strokeWidth="1.5" />
        <path d="M7 7l6 6M13 7l-6 6" stroke="#9ca3af" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return <span className={`text-[14px] ${highlight ? 'font-semibold text-[#0F1112]' : 'text-[#6b7280]'}`}>{value}</span>;
}

export default function Comparison() {
  return (
    <section className="py-14 sm:py-20 lg:py-[120px] bg-white">
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col items-center text-center gap-4 max-w-[640px] mx-auto">
          <SectionBadge>Honest Comparison</SectionBadge>
          <h2 className="text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[44px] lg:leading-[52px] font-semibold text-[#0F1112]">
            Cleanup vs freelance gig{' '}
            <em className="font-medium italic">vs full rewrite</em>
          </h2>
          <p className="text-[16px] leading-[24px] text-[#484848]">
            Three ways to fix an AI-built app. Here is what you get with each.
          </p>
        </div>

        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th className="py-4 pr-4 text-[13px] font-semibold text-[#6b7280] border-b border-[#e5e7ec]" scope="col">
                  <span className="sr-only">Feature</span>
                </th>
                {COLUMNS.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`py-4 px-4 text-[14px] font-semibold border-b border-[#e5e7ec] text-center ${
                      i === 0 ? 'text-[#ec7161] bg-[#FFF6F3] rounded-t-[12px]' : 'text-[#0F1112]'
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="py-4 pr-4 text-[14px] font-medium text-[#2f2f2f] border-b border-[#e5e7ec]">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td
                      key={i}
                      className={`py-4 px-4 border-b border-[#e5e7ec] text-center ${i === 0 ? 'bg-[#FFF6F3]' : ''}`}
                    >
                      <span className="inline-flex justify-center">
                        <CellValue value={v} highlight={i === 0} />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
