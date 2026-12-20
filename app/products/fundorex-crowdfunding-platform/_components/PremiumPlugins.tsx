import { COLOR, LIGHT_COLOR } from './constants';

const PLUGINS = [
  {
    name: 'Fundraising Plugin',
    badge: 'INCLUDED IN BUNDLE',
    badgeStyle: { background: '#dcfce7', color: '#15803d' },
    desc: 'Kickstarter-style crowdfunding on top of core Donations — campaign goals, deadlines, reward tiers, all-or-nothing or flexible funding, moderation and a refund queue.',
    features: [
      'Goal + deadline campaigns',
      'Backer reward tiers',
      'All-or-nothing or flexible funding',
      'Campaign moderation & refunds',
    ],
    docs: 'https://docs.xgenious.com/docs/fundorex/fundraising/',
    linkLabel: 'Fundraising docs',
  },
  {
    name: 'AI Multilingual Plugin',
    badge: 'INCLUDED IN BUNDLE',
    badgeStyle: { background: '#dcfce7', color: '#15803d' },
    desc: 'AI-assisted translation for campaigns, pages and UI strings. Launch your crowdfunding platform in multiple languages with review, glossary and usage controls.',
    features: [
      'AI translation with multiple providers',
      'Campaign, blog & UI content scopes',
      'Review, glossary and usage tracking',
      'Frontend language switching',
    ],
    docs: 'https://docs.xgenious.com/docs/fundorex/ai-multilingual/',
    linkLabel: 'AI Multilingual docs',
  },
  {
    name: 'Stripe Connect Plugin',
    badge: 'NEW PREMIUM PLUGIN',
    badgeStyle: { background: COLOR, color: '#fff' },
    desc: 'Route Stripe payments directly to campaign creators. Each creator connects a Stripe Express account; every payment is split automatically with your admin commission kept on the platform.',
    features: [
      'Stripe Express onboarding for creators',
      'Automatic admin commission split',
      'Core campaigns, Fundraising pledges & Community campaigns',
      'Connected accounts + transaction ledger',
    ],
    docs: 'https://docs.xgenious.com/docs/fundorex/stripe-connect/',
    linkLabel: 'Stripe Connect docs',
  },
];

export default function PremiumPlugins() {
  return (
    <section id="plugins" className="py-16 sm:py-20 scroll-mt-20" style={{ background: '#F5F6F8' }}>
      <div className="container-page px-4 sm:px-6 lg:px-0 max-w-[1100px] mx-auto">

        <div className="text-center mb-10 max-w-[680px] mx-auto">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-semibold mb-4"
            style={{ background: LIGHT_COLOR, color: COLOR }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: COLOR }} />
            Official Plugins
          </div>
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#0F1112] leading-tight mb-4">
            Premium Plugins That Extend Fundorex
          </h2>
          <p className="text-[15px] text-[#6b7280] leading-7">
            Official add-ons install from the admin Plugins screen without touching core files. Enable only what you need and keep upgrading Fundorex safely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLUGINS.map((plugin) => (
            <div
              key={plugin.name}
              className="rounded-2xl border border-[#E5E7EC] bg-white p-6 flex flex-col hover:shadow-lg transition-shadow"
            >
              <span
                className="w-fit text-[10px] font-bold px-2.5 py-1 rounded-full mb-4"
                style={plugin.badgeStyle}
              >
                {plugin.badge}
              </span>
              <h3 className="text-[19px] font-bold text-[#0F1112] mb-2">{plugin.name}</h3>
              <p className="text-[13px] text-[#6b7280] leading-6 mb-5">{plugin.desc}</p>

              <div className="flex flex-col gap-2.5 mb-6 mt-auto">
                {plugin.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5 text-[13px] text-[#374151]">
                    <svg className="flex-shrink-0 mt-0.5" width="15" height="15" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="10" fill="#dcfce7" />
                      <path d="M6 10l3 3 5-5" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </div>
                ))}
              </div>

              <a
                href={plugin.docs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold underline underline-offset-2"
                style={{ color: COLOR }}
              >
                {plugin.linkLabel}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H8M17 7v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-[13px] text-[#6b7280] mt-8 max-w-[680px] mx-auto">
          Fundraising and AI Multilingual are included in the Everything Bundle. Stripe Connect is a premium add-on for platforms that want to pay campaign creators directly through Stripe.
        </p>

      </div>
    </section>
  );
}
