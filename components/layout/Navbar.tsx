'use client';

import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  servicesDropdown,
  productsDropdown,
  companyDropdown,
  freeSoftwareDropdown,
  type DropdownItem,
} from '@/data/nav';

const DARK_PAGES = [
  '/products/helpnest-ai-chatbot-support-script',
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      aria-hidden
    >
      <path
        d="M2.5 4.5l3.5 3.5 3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Dropdown({
  label,
  items,
  active,
  dark,
}: {
  label: string;
  items: DropdownItem[];
  active?: boolean;
  dark?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }

  function scheduleClose() {
    closeTimer.current = setTimeout(() => setOpen(false), 300);
  }

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  return (
    <div
      className="relative"
      onMouseEnter={() => { cancelClose(); setOpen(true); }}
      onMouseLeave={scheduleClose}
    >
      <button
        className={`flex items-center gap-1.5 text-[14px] font-medium leading-5 transition-colors py-1 cursor-pointer ${
          active
            ? 'text-[#F26B4E]'
            : dark
            ? 'text-[#EBECEE] hover:text-white'
            : 'text-[#1a1a2e] hover:text-[#000]'
        }`}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <Chevron open={open} />
      </button>

      {open && (
        <div className="absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 bg-white border border-[#E5E7EC] rounded-2xl shadow-[0_18px_40px_rgba(15,17,18,0.10)] py-2 z-50 min-w-[240px]">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col px-4 py-2.5 hover:bg-[#F5F6F8] transition-colors"
              onClick={() => setOpen(false)}
            >
              <span className="text-[13px] font-medium text-[#0F1112]">{item.label}</span>
              {item.description && (
                <span className="text-[11px] text-[#8A8F99] mt-0.5 leading-tight">
                  {item.description}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MegaMenu({
  label,
  href,
  items,
  dark,
  active,
  kicker,
  subtitle,
  footerText,
  footerCtaLabel,
  footerCtaHref,
}: {
  label: string;
  href?: string;
  items: DropdownItem[];
  dark?: boolean;
  active?: boolean;
  kicker: string;
  subtitle: string;
  footerText: string;
  footerCtaLabel: string;
  footerCtaHref: string;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }
  function scheduleClose() {
    closeTimer.current = setTimeout(() => setOpen(false), 300);
  }
  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  const triggerClass = `flex items-center gap-1.5 text-[14px] font-medium leading-5 transition-colors py-1 cursor-pointer ${
    active
      ? 'text-[#F26B4E]'
      : dark
      ? 'text-[#EBECEE] hover:text-white'
      : 'text-[#1a1a2e] hover:text-[#000]'
  }`;

  return (
    <div
      className="relative"
      onMouseEnter={() => { cancelClose(); setOpen(true); }}
      onMouseLeave={scheduleClose}
    >
      {href ? (
        <Link
          href={href}
          className={triggerClass}
          aria-expanded={open}
          aria-haspopup="true"
        >
          {label}
          <Chevron open={open} />
        </Link>
      ) : (
        <button
          className={triggerClass}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          {label}
          <Chevron open={open} />
        </button>
      )}

      {open && (
        <div className="absolute top-[calc(100%+12px)] left-0 -ml-8 w-[680px] max-w-[calc(100vw-2rem)] bg-white border border-[#E5E7EC] rounded-2xl shadow-[0_24px_60px_rgba(15,17,18,0.16)] p-3 z-50">
          <div className="flex items-center justify-between px-3 pt-1 pb-2.5">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8A8F99]">{kicker}</span>
            <span className="text-[11px] text-[#B0B4BD]">{subtitle}</span>
          </div>

          <div className="grid grid-cols-2 gap-1">
            {items.map((item) => {
              const accent = item.accent ?? '#F26B4E';
              const external = item.href.startsWith('http');
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F5F6F8] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <span
                    className="w-9 h-9 rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0 text-[15px] font-bold transition-transform group-hover:scale-105"
                    style={{ background: `${accent}18`, color: accent }}
                  >
                    {item.icon ? (
                      <item.icon size={18} stroke={1.8} />
                    ) : item.image ? (
                      <Image sizes="36px" src={item.image} alt={`${item.label} logo`} width={36} height={36} className="w-full h-full object-cover" />
                    ) : (
                      item.label[0]
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5">
                      <span className="text-[13px] font-semibold text-[#0F1112]">{item.label}</span>
                      {item.category && (
                        <span
                          className="text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wide whitespace-nowrap flex-shrink-0"
                          style={{ background: `${accent}14`, color: accent }}
                        >
                          {item.category}
                        </span>
                      )}
                    </span>
                    {item.description && (
                      <span className="block text-[11px] text-[#8A8F99] mt-0.5 leading-tight truncate">
                        {item.description}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-2 pt-2.5 border-t border-[#F0F1F3] flex items-center justify-between px-3">
            <span className="text-[12px] text-[#8A8F99]">{footerText}</span>
            <Link
              href={footerCtaHref}
              className="text-[12px] font-semibold text-[#F26B4E] hover:underline"
              onClick={() => setOpen(false)}
            >
              {footerCtaLabel} →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [forceWhite, setForceWhite] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const check = () => setForceWhite('navWhite' in document.documentElement.dataset);
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-nav-white'] });
    return () => obs.disconnect();
  }, []);

  const isCheckout = pathname?.startsWith('/checkout');
  const isDark = !forceWhite && DARK_PAGES.some((p) => pathname?.startsWith(p));
  const isServicesActive = servicesDropdown.some((s) => pathname === s.href || pathname?.startsWith(`${s.href}/`));

  const noSticky =
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/forgot-password' ||
    pathname === '/verify-email' ||
    pathname?.startsWith('/reset-password') ||
    pathname?.startsWith('/my-account') ||
    pathname?.startsWith('/checkout');

  const linkClass = isDark
    ? 'text-[14px] font-medium leading-5 text-[#EBECEE] hover:text-white transition-colors'
    : 'text-[14px] font-medium leading-5 text-[#1a1a2e] hover:text-[#000] transition-colors';

  const hamburgerClass = isDark ? 'bg-[#EBECEE]' : 'bg-[#1a1a2e]';

  // Checkout: strip dropdown nav links so there's no browsing escape route,
  // but keep Contact + account access for support during the purchase.
  if (isCheckout) {
    return (
      <header className="relative py-3 px-3 lg:py-4 lg:px-8">
        <div className="max-w-[1320px] mx-auto">
          <div className="h-[60px] flex items-center justify-between">
            <Link href="/" className="flex items-center flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img fetchPriority="low" src="/xgenious-logo.svg" alt="Xgenious" className="h-[34px] w-auto" />
            </Link>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Button href="/contact" variant="primary" size="sm">Contact Us</Button>

              <Link
                href="/my-account"
                aria-label="My Account"
                className="group relative w-[38px] h-[38px] rounded-full bg-[#F26B4E] flex items-center justify-center flex-shrink-0 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(242,107,78,0.45)] active:translate-y-0"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-[#F26B4E] opacity-0 scale-100 group-hover:scale-[1.45] group-hover:opacity-30 transition-all duration-500 ease-out"
                />
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="relative">
                  <path
                    d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"
                    fill="white"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`${noSticky && !isDark ? 'relative' : isDark ? 'absolute top-[var(--promo-h,0px)] left-0 right-0 z-50' : 'fixed top-[var(--promo-h,0px)] left-0 right-0 z-50'} pt-3 px-3 lg:pt-4 lg:px-8`}>
      <div
        className={`max-w-[1320px] mx-auto rounded-full transition-shadow duration-300 ${isDark ? 'border border-[#3F3F3F]' : 'border-0'} ${
          scrolled
            ? 'shadow-[0_12px_32px_rgba(0,0,0,0.15)]'
            : 'shadow-[0_4px_18px_rgba(0,0,0,0.08)]'
        }`}
        style={{ background: isDark ? 'rgba(206,212,255,0.12)' : '#ffffff' }}
      >
        <div className="px-5 h-[60px] flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img fetchPriority="low"
              src={isDark ? '/xgenious-logo-white.png' : '/xgenious-logo.svg'}
              alt="Xgenious"
              className="h-[34px] w-auto"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            <MegaMenu
              label="Services"
              href="/services"
              items={servicesDropdown}
              dark={isDark}
              active={isServicesActive}
              kicker="Our Services"
              subtitle="Fixed scope, fixed price, committed dates"
              footerText="Not sure which service fits?"
              footerCtaLabel="Book a free call"
              footerCtaHref="/book-a-call"
            />
            <MegaMenu
              label="Product"
              items={productsDropdown}
              dark={isDark}
              kicker="Our Products"
              subtitle={`${productsDropdown.length} ready-to-launch platforms`}
              footerText="Need something custom-built?"
              footerCtaLabel="Custom SaaS Development"
              footerCtaHref="/custom-saas-development-company"
            />
            <MegaMenu
              label="Free Software"
              items={freeSoftwareDropdown}
              dark={isDark}
              active={pathname?.startsWith('/free-software')}
              kicker="Free & Open Source"
              subtitle={`${freeSoftwareDropdown.length} free, MIT-licensed products`}
              footerText="Need it customized or hosted for you?"
              footerCtaLabel="Contact Us"
              footerCtaHref="/contact"
            />
            <Dropdown label="Company" items={companyDropdown} dark={isDark} />
            <Link href="/blog" className={linkClass}>Blog</Link>
            <Link href="/contact" className={linkClass}>Contact</Link>
          </nav>

          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            <Button href="/contact" variant="primary" size="sm">Contact Us</Button>

            <Link
              href="/my-account"
              aria-label="My Account"
              className="group relative w-[38px] h-[38px] rounded-full bg-[#F26B4E] flex items-center justify-center flex-shrink-0 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(242,107,78,0.45)] active:translate-y-0"
            >
              <span
                aria-hidden
                className="absolute inset-0 rounded-full bg-[#F26B4E] opacity-0 scale-100 group-hover:scale-[1.45] group-hover:opacity-30 transition-all duration-500 ease-out"
              />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="relative">
                <path
                  d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"
                  fill="white"
                />
              </svg>
            </Link>
          </div>

          <button
            className="lg:hidden p-2 flex flex-col gap-1.5 ml-auto"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 ${hamburgerClass} transition-all origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 ${hamburgerClass} transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 ${hamburgerClass} transition-all origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden mt-2 max-w-[1320px] mx-auto bg-white rounded-3xl border border-[#E5E7EC] shadow-lg px-6 py-5 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          {[
            { label: 'Services', items: servicesDropdown },
            { label: 'Product', items: productsDropdown },
            { label: 'Free Software', items: freeSoftwareDropdown },
            { label: 'Company', items: companyDropdown },
          ].map((g) => (
            <details key={g.label} className="group">
              <summary className="text-[14px] font-medium text-[#2F2F2F] cursor-pointer list-none flex items-center justify-between">
                {g.label}
                <span className="group-open:rotate-180 transition-transform">
                  <Chevron open={false} />
                </span>
              </summary>
              <div className="mt-2 pl-3 flex flex-col gap-2.5">
                {g.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex flex-col"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="text-[13px] font-medium text-[#2F2F2F] hover:text-[#0F1112]">{item.label}</span>
                    {item.description && (
                      <span className="text-[11px] text-[#8A8F99] leading-tight">{item.description}</span>
                    )}
                  </Link>
                ))}
              </div>
            </details>
          ))}

          <Link href="/blog" className="text-[14px] font-medium text-[#2F2F2F]" onClick={() => setMenuOpen(false)}>
            Blog
          </Link>
          <Link href="/contact" className="text-[14px] font-medium text-[#2F2F2F]" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
          <Button href="/my-account" variant="primary" size="sm" onClick={() => setMenuOpen(false)}>
            My Account
          </Button>
        </div>
      )}
    </header>
  );
}
