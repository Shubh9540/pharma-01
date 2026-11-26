'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HiBars3, HiXMark, HiArrowUpRight } from 'react-icons/hi2';
import { BioPharmaHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: BioPharmaHeaderData;
}

export function Header({ data }: HeaderProps) {
  const [activeHash, setActiveHash] = useState<string>('#hero');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = data.navLinks.map((item) => item.href.replace('/#', ''));

    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      const scrollPos = window.scrollY + 140;
      let current = sectionIds[0] ?? 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveHash(`#${current}`);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [data.navLinks]);

  const handleNavClick = (href: string) => {
    const hash = href.includes('#') ? `#${href.split('#')[1]}` : '#hero';
    setActiveHash(hash);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-bg-main)] transition-shadow duration-200 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="mx-auto flex h-24 max-w-[1280px] items-center justify-between gap-4 px-4 sm:h-28 lg:px-8">
        <Link
          href="/#hero"
          onClick={() => handleNavClick('/#hero')}
          className="flex shrink-0 items-center"
        >
          <Image
            src={data.logo}
            alt={data.logoAlt}
            width={320}
            height={80}
            unoptimized
            priority
            className="h-16 w-auto object-contain sm:h-20"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {data.navLinks.map((link, idx) => {
            const hash = link.href.includes('#') ? `#${link.href.split('#')[1]}` : '';
            const isActive = activeHash === hash;
            return (
              <Link
                key={`${link.id}-${idx}`}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[var(--color-primary)]'
                    : 'text-[var(--color-heading)] hover:text-[var(--color-primary)]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-[var(--color-accent)] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link
            href={data.ctaHref}
            onClick={() => handleNavClick(data.ctaHref)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            <span>{data.ctaText}</span>
            <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label={data.mobileMenuAriaLabel}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] lg:hidden"
        >
          <HiBars3 className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-black opacity-45"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-xs flex-col justify-between bg-[var(--color-bg-main)] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
                <Image
                  src={data.logo}
                  alt={data.logoAlt}
                  width={168}
                  height={42}
                  unoptimized
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={data.closeMenuAriaLabel}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-heading)]"
                >
                  <HiXMark className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {data.navLinks.map((link, idx) => {
                  const hash = link.href.includes('#')
                    ? `#${link.href.split('#')[1]}`
                    : '';
                  const isActive = activeHash === hash;
                  return (
                    <Link
                      key={`${link.id}-mob-${idx}`}
                      href={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                          : 'text-[var(--color-heading)] hover:bg-[var(--color-bg-soft)]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              href={data.ctaHref}
              onClick={() => handleNavClick(data.ctaHref)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              <span>{data.ctaText}</span>
              <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
