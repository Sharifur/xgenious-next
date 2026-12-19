import type { ComponentType } from 'react';
import {
  IconSchool,
  IconAddressBook,
  IconUsersGroup,
  IconHeadset,
  IconSend,
  IconBug,
  IconShoppingCart,
  IconFileInvoice,
  IconLayoutGrid,
  IconBrowser,
  IconDeviceMobile,
  IconCloudComputing,
  IconRobot,
  IconRocket,
  IconSparkles,
  IconBriefcase,
} from '@tabler/icons-react';

export interface DropdownItem {
  label: string;
  href: string;
  description?: string;
  category?: string;
  accent?: string;
  image?: string;
  icon?: ComponentType<{ size?: number; stroke?: number; className?: string }>;
}

export const servicesDropdown: DropdownItem[] = [
  { label: 'Web App Development', description: 'B2B portals, dashboards & enterprise platforms', category: 'Web', accent: '#2563eb', icon: IconBrowser, href: '/web-app-development-company' },
  { label: 'Mobile App Development', description: 'iOS, Android & cross-platform apps', category: 'Mobile', accent: '#059669', icon: IconDeviceMobile, href: '/mobile-app-development' },
  { label: 'SaaS Development', description: 'End-to-end SaaS products from MVP to scale', category: 'SaaS', accent: '#7c3aed', icon: IconCloudComputing, href: '/custom-saas-development-company' },
  { label: 'AI Agent Development', description: 'Custom AI agents & workflow automation', category: 'AI', accent: '#0891b2', icon: IconRobot, href: '/ai-agent-development-services' },
  { label: 'MVP Development', description: 'Working product in 6–8 weeks, built to scale', category: 'MVP', accent: '#d97706', icon: IconRocket, href: '/saas-mvp-development' },
  { label: 'Vibe Coding Cleanup', description: 'Audit & fix apps built with Lovable or Bolt', category: 'New', accent: '#ec7161', icon: IconSparkles, href: '/vibe-coding-cleanup-services' },
  { label: 'Case Studies', description: 'Shipped products and client builds', category: 'Proof', accent: '#475569', icon: IconBriefcase, href: '/case-studies' },
  { label: 'All Services', description: 'SaaS, web, mobile, MVP, AI and cleanup', category: 'Overview', accent: '#0F1112', icon: IconLayoutGrid, href: '/services' },
];

export const productsDropdown: DropdownItem[] = [
  { label: 'Nazmart', description: 'Multi-Tenancy eCommerce SAAS', category: 'eCommerce SaaS', accent: '#16a34a', image: '/products/menu/nazmart.png', href: '/products/nazmart-multi-tenancy-ecommerce-platform' },
  { label: 'Grenmart', description: 'Organic Grocery eCommerce Platform', category: 'Grocery eCommerce', accent: '#2f9e44', image: '/products/menu/grenmart.png', href: '/products/grenmart-organic-grocery-ecommerce' },
  { label: 'Helpnest', description: 'AI Power Support Chatbot', category: 'AI Support', accent: '#4F46E5', image: '/products/menu/helpnest.png', href: '/products/helpnest-ai-chatbot-support-script' },
  { label: 'Botmerze', description: 'AI Chatbot SaaS for WooCommerce & Shopify', category: 'AI Chatbot', accent: '#007066', image: '/products/menu/botmerze.png', href: '/products/botmerze-ai-chatbot-saas-ecommerce' },
  { label: 'MultiSaas', description: 'Multi-Tenant Website Builder SaaS', category: 'Website Builder', accent: '#eb6149', image: '/products/menu/multisaas.png', href: '/products/multisaas-website-builder-saas' },
  { label: 'Nexelit', description: 'Multipurpose Website CMS', category: 'CMS', accent: '#6366f1', image: '/products/menu/nexelit.png', href: '/products/nexelit-multipurpose-website-business-management-system-cms' },
  { label: 'ListOcean', description: 'Classified Ads & Listing Platform', category: 'Classifieds', accent: '#0891b2', image: '/products/menu/listocean-thumb.png', href: '/products/listocean-classified-ads-listing-platform' },
  { label: 'SafeCart', description: 'Multi-Vendor Laravel eCommerce Platform', category: 'eCommerce', accent: '#1f9960', image: '/products/menu/safecart.png', href: '/products/safecart-multi-vendor-laravel-ecommerce-platform' },
  { label: 'Zaika', description: 'Single Vendor Laravel eCommerce Platform', category: 'eCommerce', accent: '#d6336c', image: '/products/menu/zaika.png', href: '/products/zaika-ecommerce-shopping-laravel-platform' },
  { label: 'Influstar', description: 'Influencer Hiring Marketplace Platform', category: 'Marketplace', accent: '#7c3aed', image: '/products/menu/influstar.png', href: '/products/influstar-influencer-hiring-marketplace-platform' },
  { label: 'Fundorex', description: 'Crowdfunding Platform', category: 'Crowdfunding', accent: '#f59e0b', image: '/products/menu/fundorex.png', href: '/products/fundorex-crowdfunding-platform' },
  { label: 'Xilancer', description: 'Freelancer Marketplace Platform', category: 'Freelance', accent: '#a855f7', image: '/products/menu/xilancer.png', href: '/products/xilancer-freelancer-marketplace-script' },
  { label: 'Prohandy', description: 'On-Demand Service Provider Marketplace', category: 'Home Services', accent: '#059669', image: '/products/menu/prohandy.png', href: '/products/prohandy-on-demand-home-service-marketplace' },
  { label: 'GoCar', description: 'On-Demand Car Service Marketplace', category: 'Car Service', accent: '#DC2626', image: '/products/menu/gocar.png', href: '/products/gocar-on-demand-car-service-marketplace' },
  { label: 'Qixer', description: 'Multi-Vendor On-Demand Service Marketplace', category: 'Marketplace', accent: '#0ea5e9', image: '/products/menu/qixer.png', href: '/products/qixer-on-demand-service-marketplace' },
];

export const freeSoftwareDropdown: DropdownItem[] = [
  { label: 'Genius School Management', description: 'Free school ERP: Laravel 11 + React 18', category: 'School ERP', accent: '#4f46e5', icon: IconSchool, href: '/free-software/genius-school-management' },
  { label: 'Genius CRM', description: 'Free self-hosted CRM: Laravel 12 + React 19', category: 'CRM', accent: '#ec7161', icon: IconAddressBook, href: '/free-software/genius-crm' },
  { label: 'Genius HRM', description: 'Free HR management system: Laravel + React', category: 'HRM', accent: '#7c3aed', icon: IconUsersGroup, href: '/free-software/genius-hrm' },
  { label: 'Genius Support', description: 'Free self-hosted support portal: Laravel + Reverb', category: 'Support', accent: '#0284c7', icon: IconHeadset, href: '/free-software/genius-support' },
  { label: 'Genius Campaign', description: 'Free self-hosted email outreach: bring your own AWS SES', category: 'Marketing', accent: '#6366F1', icon: IconSend, href: '/free-software/genius-campaign' },
  { label: 'Genius Debug', description: 'Self-hosted Sentry alternative: error monitoring + replay', category: 'Monitoring', accent: '#6C5FC7', icon: IconBug, href: '/free-software/genius-debug' },
  { label: 'Genius Commerz', description: 'Free self-hosted eCommerce platform: Laravel 12 + React 19', category: 'eCommerce', accent: '#059669', icon: IconShoppingCart, href: '/free-software/free-self-hosted-ecommerce-platform' },
  { label: 'Genius Books', description: 'Free multi-tenant accounting software: Laravel 13 + React 19', category: 'Accounting', accent: '#4f46e5', icon: IconFileInvoice, href: '/free-software/free-accounting-software' },
];

export const freeToolsLink = { label: 'Free Tools', href: '/free-tools' };

export const companyDropdown: DropdownItem[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Documentation', href: 'https://docs.xgenious.com/' },
];

export const footerLinks = {
  links: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Refund Policy', href: '/refund' },
    { label: 'Support Center', href: '#' },
    { label: 'Support Policy', href: '#' },
    { label: 'Terms Of Service', href: '/terms' },
  ],
  services: [
    { label: 'All Services', href: '/services' },
    { label: 'Web App Development', href: '/web-app-development-company' },
    { label: 'Mobile App Development', href: '/mobile-app-development' },
    { label: 'SaaS Development', href: '/custom-saas-development-company' },
    { label: 'AI Agent Development', href: '/ai-agent-development-services' },
    { label: 'MVP Development', href: '/saas-mvp-development' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Support Center', href: '#' },
    { label: 'Contact', href: '/contact' },
    { label: 'My Account', href: '#' },
  ],
};
