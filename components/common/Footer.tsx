import Image from 'next/image';
import Link from 'next/link';
import { HiOutlineEnvelope, HiOutlineMapPin, HiOutlinePhone } from 'react-icons/hi2';
import { BioPharmaFooterData } from '@/types/templates.types';

interface FooterProps {
  data: BioPharmaFooterData;
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full overflow-hidden border-t-2 border-[var(--color-accent)] bg-[var(--color-primary-dark)] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-10 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">
          <div className="shrink-0">
            <Link href="/#hero" className="inline-block">
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={340}
                height={85}
                unoptimized
                className="h-20 w-auto object-contain sm:h-24"
              />
            </Link>
          </div>

          <div className="lg:border-l lg:border-white lg:border-opacity-15 lg:pl-10">
            <h3 className="font-display-title text-sm font-bold text-[var(--color-accent)]">
              {data.quickLinksTitle}
            </h3>

            <ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
              {data.quickLinks.map((item, idx) => (
                <li key={`${item.id}-${idx}`}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-emerald-100 opacity-90 transition-opacity hover:opacity-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-emerald-100 opacity-90">
              <a
                href={data.phoneHref}
                className="inline-flex items-center gap-2 transition-opacity hover:opacity-100"
              >
                <HiOutlinePhone
                  className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>{data.phone}</span>
              </a>

              <a
                href={data.emailHref}
                className="inline-flex items-center gap-2 transition-opacity hover:opacity-100"
              >
                <HiOutlineEnvelope
                  className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>{data.email}</span>
              </a>

              <span className="inline-flex items-center gap-2">
                <HiOutlineMapPin
                  className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>{data.address}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white border-opacity-15 py-4 text-center text-xs text-emerald-100 opacity-80">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
          {data.copyrightText}
        </div>
      </div>
    </footer>
  );
}
