'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { BioPharmaServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: BioPharmaServicesData;
}

export function Services({ data }: ServicesProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="services"
      className="w-full overflow-x-clip bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mb-8 max-w-2xl lg:mb-10">
          <h2 className="font-display-title text-2xl font-extrabold leading-tight text-[var(--color-heading)] sm:text-3xl lg:text-4xl">
            {data.title}
          </h2>
          <p className="mt-3 text-base text-[var(--color-text)]">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Photo Stage (Desktop) */}
          <div className="hidden lg:sticky lg:top-32 lg:col-span-5 lg:block">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--color-bg-soft)]">
              {data.items.map((item, idx) => (
                <div
                  key={`${item.id}-stage-${idx}`}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    idx === activeIndex
                      ? 'opacity-100'
                      : 'pointer-events-none opacity-0'
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right One-by-One Mouse-Scroll Triggered Service Cards */}
          <div className="space-y-5 lg:col-span-7">
            {data.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.article
                  key={`${item.id}-${idx}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  onViewportEnter={() => setActiveIndex(idx)}
                  viewport={{ amount: 0.45 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer overflow-hidden rounded-xl border p-6 transition-all duration-300 ${
                    isActive
                      ? 'border-[var(--color-primary)] bg-[var(--color-card)] shadow-md'
                      : 'border-[var(--color-border)] bg-[var(--color-bg-soft)] hover:border-[var(--color-accent)]'
                  }`}
                >
                  {/* Mobile Photo */}
                  <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-lg lg:hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
                    <span>{item.category}</span>
                    <span>
                      {String(idx + 1).padStart(2, '0')} &middot; {item.code}
                    </span>
                  </div>

                  <h3 className="font-display-title mt-2.5 text-xl font-bold text-[var(--color-heading)] sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
                    {item.summary}
                  </p>

                  <div className="mt-4 border-t border-[var(--color-border)] pt-3.5 text-xs font-semibold text-[var(--color-primary)]">
                    {item.formulation}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
