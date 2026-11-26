'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BioPharmaHeroData } from '@/types/templates.types';

interface HeroProps {
  data: BioPharmaHeroData;
}

export function Hero({ data }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.6]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-surface relative w-full overflow-x-clip border-b border-[var(--color-border)] py-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="mb-8 max-w-4xl lg:mb-10"
        >
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-display-title text-3xl font-extrabold leading-[1.08] tracking-tight text-[var(--color-heading)] sm:text-5xl lg:text-[56px]"
          >
            {data.title}{' '}
            <span className="text-[var(--color-primary)]">
              {data.titleHighlight}
            </span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
            style={{ transformOrigin: 'left' }}
            className="mt-5 h-1 w-24 rounded-full bg-[var(--color-accent)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
          className="relative h-[260px] w-full overflow-hidden rounded-xl bg-[var(--color-bg-soft)] shadow-md sm:h-[380px] lg:h-[480px]"
        >
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="h-full w-full"
          >
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              unoptimized
              priority
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
