'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { HiArrowUpRight, HiPlus } from 'react-icons/hi2';
import { BioPharmaFaqData } from '@/types/templates.types';

interface FaqProps {
  data: BioPharmaFaqData;
}

export function Faq({ data }: FaqProps) {
  const [openId, setOpenId] = useState<string>(data.items[0]?.id ?? '');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="w-full overflow-hidden bg-[var(--color-bg-soft)] py-8 lg:py-14"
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
          <div className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <div className="rounded-xl bg-[var(--color-primary-dark)] p-6 text-white">
              <div className="font-display-title text-lg font-bold text-[var(--color-accent)]">
                {data.supportLabel}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100 opacity-90">
                {data.supportCaption}
              </p>
              <Link
                href={data.supportCtaHref}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
              >
                <span>{data.supportCtaText}</span>
                <HiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {data.items.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={`${item.id}-${idx}`}
                  className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? 'border-[var(--color-primary)] bg-[var(--color-card)] shadow-sm'
                      : 'border-[var(--color-border)] bg-[var(--color-bg-main)] hover:border-[var(--color-accent)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-display-title text-xs font-bold tracking-wider text-[var(--color-accent)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display-title text-base font-bold text-[var(--color-heading)] sm:text-lg">
                        {item.question}
                      </span>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isOpen
                          ? 'bg-[var(--color-primary)] text-white'
                          : 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                      }`}
                    >
                      <HiPlus className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[var(--color-border)] px-5 pb-5 pt-4 text-sm leading-relaxed text-[var(--color-text)] sm:px-6 sm:text-base">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
