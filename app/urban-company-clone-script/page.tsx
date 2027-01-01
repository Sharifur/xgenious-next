import type { Metadata } from 'next';
import RelatedGuides from '@/components/sections/RelatedGuides';
import { COMBO_PRICE } from '@/app/products/prohandy-on-demand-home-service-marketplace/_components/constants';
import Pricing from '@/app/handyman-app-script/_components/Pricing';
import JsonLd from './_components/JsonLd';
import Hero from './_components/Hero';
import Money from './_components/Money';
import Models from './_components/Models';
import FeatureMap from './_components/FeatureMap';
import Revenue from './_components/Revenue';
import LaunchPlan from './_components/LaunchPlan';
import CostTime from './_components/CostTime';
import Gaps from './_components/Gaps';
import FaqSection from './_components/FaqSection';
import BottomCta from './_components/BottomCta';

const CANONICAL = 'https://xgenious.com/urban-company-clone-script';
const SOCIAL_TITLE = 'Urban Company Clone Script: Your Own Home Services Marketplace';
const SOCIAL_DESCRIPTION = 'Fixed-price services, verified professionals, commission and Flutter apps for customers and providers. Self-hosted, one-time price.';

export const metadata: Metadata = {
  title: { absolute: 'Urban Company Clone Script: Run Your Own Home Services App' },
  description: 'Launch an app like Urban Company in your city: fixed-price services, verified pros, commission and both apps. ProHandy script, $69 with Flutter apps.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
    url: CANONICAL,
    type: 'website',
    images: [{ url: '/products/prohandy-hero.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SOCIAL_TITLE,
    description: SOCIAL_DESCRIPTION,
    images: ['/products/prohandy-hero.png'],
  },
  keywords: [
    'urban company clone script',
    'urban company clone',
    'urbanclap clone',
    'taskrabbit clone script',
    'app like urban company',
  ],
};

export default function UrbanCompanyCloneScriptPage() {
  return (
    <>
      <JsonLd />
      <Hero />
      <Money />
      <Models />
      <FeatureMap />
      <Revenue />
      <Pricing
        intro={`For an Urban Company-style launch with customer and provider apps, you need the $${COMBO_PRICE} Everything Bundle. Regular covers the web platform and admin panel. Exclusive adds white-label and SaaS rights.`}
      />
      <LaunchPlan />
      <CostTime />
      <Gaps />
      <FaqSection />
      <RelatedGuides
        guides={[
          { href: '/urban-company-business-model', label: 'Urban Company business model', blurb: 'How Urban Company makes money, with FY26 numbers.' },
          { href: '/how-to-start-a-handyman-marketplace', label: 'How to start a handyman marketplace', blurb: 'A launch plan from first city to first customers.' },
          { href: '/how-to-build-an-app-like-taskrabbit', label: 'How to build an app like TaskRabbit', blurb: 'What a custom home services app costs to build.' },
          { href: '/monetization-models-for-home-service-marketplace', label: 'Monetization models for a home service marketplace', blurb: 'Commission, booking fees and other ways a marketplace earns.' },
          { href: '/top-on-demand-home-services-business-models', label: 'Top on-demand home services business models', blurb: 'How home services marketplaces structure supply, pricing and take rate.' },
          { href: '/job-posting-vs-instant-booking-service-marketplace', label: 'Job posting vs instant booking', blurb: 'Which booking model fits fixed-price services and which fits custom jobs.' },
          { href: '/best-on-demand-service-marketplace-platforms', label: 'Best on-demand service marketplace scripts', blurb: '10 handyman and home service scripts compared by price and included apps.' },
          { href: '/prohandy-vs-demandium', label: 'ProHandy vs Demandium', blurb: 'What each base price includes, which apps are add-ons, and how jobs get matched.' },
          { href: '/handyman-app-script', label: 'See everything included in the handyman app script', blurb: 'Licence, hosting and feature answers for the same ProHandy script.' },
          { href: '/free-tools/home-service-marketplace-commission-calculator', label: 'Home service marketplace commission calculator', blurb: 'Model commission, booking volume and payouts before you launch.' },
          { href: '/products/prohandy-on-demand-home-service-marketplace', label: 'ProHandy product page', blurb: 'Pricing, demo and licence details for the home service marketplace script.' },
        ]}
      />
      <BottomCta />
    </>
  );
}
