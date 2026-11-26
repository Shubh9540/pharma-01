'use client';

import { motion } from 'framer-motion';
import { BioPharmaPartnersData } from '@/types/templates.types';

interface PartnersProps {
  data: BioPharmaPartnersData;
}

export function Partners({ data }: PartnersProps) {
  const rowOne = [...data.items, ...data.items];
  const rowTwo = [...data.items].reverse();
  const rowTwoLoop = [...rowTwo, ...rowTwo];

  return (
    <section
      id="partners"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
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
      </div>

      <div className="space-y-4">
        {/* Row 1: Smooth Leftward Marquee */}
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 32 }}
            className="flex shrink-0 gap-4 pr-4"
          >
            {rowOne.map((partner, idx) => (
              <div
                key={`${partner.id}-r1-${idx}`}
                className="flex w-64 shrink-0 items-center gap-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-4 transition-colors hover:border-[var(--color-primary)] sm:w-72"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] font-display-title text-sm font-extrabold text-[var(--color-primary)]">
                  {partner.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="truncate font-display-title text-sm font-bold text-[var(--color-heading)]">
                    {partner.name}
                  </div>
                  <div className="truncate text-xs text-[var(--color-text-muted)]">
                    {partner.sector} &middot; {partner.region}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Row 2: Smooth Rightward Counter-Marquee */}
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ['-50%', '0%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 36 }}
            className="flex shrink-0 gap-4 pr-4"
          >
            {rowTwoLoop.map((partner, idx) => (
              <div
                key={`${partner.id}-r2-${idx}`}
                className="flex w-64 shrink-0 items-center gap-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-5 py-4 transition-colors hover:border-[var(--color-accent)] sm:w-72"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-soft)] font-display-title text-sm font-extrabold text-[var(--color-accent)]">
                  {partner.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="truncate font-display-title text-sm font-bold text-[var(--color-heading)]">
                    {partner.name}
                  </div>
                  <div className="truncate text-xs text-[var(--color-text-muted)]">
                    {partner.sector} &middot; {partner.region}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

