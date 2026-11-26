'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BioPharmaAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: BioPharmaAboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.02, 1]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="w-full overflow-x-clip bg-[var(--color-bg-soft)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Scroll-Parallax Framed Photo */}
          <div className="lg:col-span-5">
            <motion.div style={{ y: frameY }} className="relative">
              <div className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-xl border-2 border-[var(--color-accent)] sm:block" />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--color-card)] shadow-md">
                <motion.div style={{ scale: imageScale }} className="h-full w-full">
                  <Image
                    src={data.image}
                    alt={data.imageAlt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right: Editorial Narrative with Staggered Scroll Reveals */}
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="font-display-title text-2xl font-extrabold leading-tight text-[var(--color-heading)] sm:text-3xl lg:text-4xl"
            >
              {data.title}
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              style={{ transformOrigin: 'left' }}
              className="mt-5 h-0.5 w-20 bg-[var(--color-accent)]"
            />

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.1 }}
              >
                {data.description}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.2 }}
              >
                {data.secondaryDescription}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.3 }}
              >
                {data.tertiaryDescription}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--color-border)] pt-5 text-sm font-semibold text-[var(--color-primary)]"
            >
              <span className="font-display-title text-base font-bold text-[var(--color-heading)]">
                {data.badgeValue}
              </span>
              <span className="text-[var(--color-accent)]">&bull;</span>
              <span>{data.badgeLabel}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
