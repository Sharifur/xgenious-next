import ServicePricing, { type PricingPlan } from '@/components/sections/ServicePricing';
import { FULL_AUDIT_PRICE } from './AuditMenu';

const plans: PricingPlan[] = [
  {
    name: 'Full Audit',
    price: `$${FULL_AUDIT_PRICE}`,
    timeline: '3–5 business days',
    bestFor: 'Founders who want to know exactly what is wrong before spending more.',
    features: [
      'Security, functionality, UI/UX and responsive audits',
      'Written report in plain language',
      'Ranked fix plan with effort estimates',
      'Keep / fix / rebuild label for every part',
      '45-minute walkthrough call',
      '100% credited toward a Cleanup Sprint',
    ],
    cta: 'Book the Full Audit',
    ctaHref: '#booking',
  },
  {
    name: 'Cleanup Sprint',
    timeline: '2–4 weeks',
    bestFor: 'AI-built apps with real users, payments or a launch date.',
    features: [
      'Everything in the Full Audit',
      'All critical and high-risk issues fixed',
      'Database rules locked down, secrets moved server-side',
      'Server-side validation and rate limits',
      'Tests for core user flows',
      'Staging environment and CI/CD',
      'Error monitoring set up',
      '30-day post-launch support',
    ],
    cta: 'Get a Cleanup Quote',
    ctaHref: '#booking',
    dark: true,
  },
  {
    name: 'Production Rebuild',
    timeline: '6–12 weeks',
    bestFor: 'Apps whose core can’t support real users or growth.',
    features: [
      'Keep / fix / rebuild plan for each component',
      'Failing modules rebuilt on a production stack',
      'Data and user migration',
      'Multi-tenancy or billing upgrades if needed',
      'Full test suite and CI/CD',
      '6-month post-launch support',
    ],
    cta: 'Get a Rebuild Quote',
    ctaHref: '#booking',
  },
];

export default function Pricing() {
  return (
    <ServicePricing
      plans={plans}
      heading="From audit to launch-ready, at a fixed price"
      subhead="Start with an audit. If you want us to fix what we find, the cleanup is quoted at a fixed price before work starts."
      crossLink={{
        text: 'Want a fresh build instead of a cleanup? See our',
        href: '/saas-mvp-development',
        label: 'SaaS MVP Development',
      }}
    />
  );
}
