import SectionBadge from '@/components/ui/SectionBadge';

const SIGNS = [
  {
    title: 'Every new prompt breaks something else',
    desc: 'You fix one feature and two others stop working. The AI has no memory of why the code is shaped the way it is.',
  },
  {
    title: "You're not sure who can read your database",
    desc: 'Supabase or Firebase rules were never checked. Any logged-in user, or anyone at all, may be able to read other people’s data.',
  },
  {
    title: 'API keys live in the frontend',
    desc: 'Stripe, OpenAI or service-role keys are bundled into the browser code, where anyone can copy them.',
  },
  {
    title: 'No tests, no staging',
    desc: 'Every change goes straight to production, and the only test is clicking around and hoping.',
  },
  {
    title: 'Payments or webhooks fail silently',
    desc: 'Customers pay but don’t get access, or subscriptions never cancel. Nobody notices until a support email arrives.',
  },
  {
    title: 'A developer quoted you a full rewrite',
    desc: 'Before throwing it all away, find out what is actually broken. Most AI-built apps have parts worth keeping.',
  },
];

export default function WarningSigns() {
  return (
    <section className="py-14 sm:py-20 lg:py-[120px]" style={{ background: '#F5F6F8' }}>
      <div className="container-page px-4 sm:px-6 lg:px-0 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col items-center text-center gap-4 max-w-[640px] mx-auto">
          <SectionBadge>Warning Signs</SectionBadge>
          <h2 className="text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px] lg:text-[44px] lg:leading-[52px] font-semibold text-[#0F1112]">
            Signs your vibe-coded app{' '}
            <em className="font-medium italic">needs cleanup</em>
          </h2>
          <p className="text-[16px] leading-[24px] text-[#484848]">
            If two or more of these sound familiar, get an audit before you add users, take payments or raise money.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SIGNS.map((s, i) => (
            <div key={s.title} className="rounded-[16px] bg-white p-6 sm:p-7 flex flex-col gap-3 border border-[#e5e7ec]">
              <span className="text-[13px] font-semibold text-[#ec7161]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-[18px] leading-[26px] font-semibold text-[#0F1112]">{s.title}</h3>
              <p className="text-[14px] leading-[22px] text-[#484848]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
