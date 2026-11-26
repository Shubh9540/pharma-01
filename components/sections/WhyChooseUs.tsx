'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  HiOutlineBeaker,
  HiOutlineHeart,
  HiOutlineShieldCheck,
  HiOutlineTruck,
} from 'react-icons/hi2';
import {
  BioPharmaWhyChooseUsData,
  WhyChooseFeatureItem,
} from '@/types/templates.types';

interface WhyChooseUsProps {
  data: BioPharmaWhyChooseUsData;
}

function FeatureIcon({ icon }: { icon: WhyChooseFeatureItem['icon'] }) {
  const cls = 'h-5 w-5 text-[var(--color-accent)]';
  switch (icon) {
    case 'flask':
      return <HiOutlineBeaker className={cls} aria-hidden="true" />;
    case 'award':
      return <HiOutlineShieldCheck className={cls} aria-hidden="true" />;
    case 'truck':
      return <HiOutlineTruck className={cls} aria-hidden="true" />;
    case 'heart':
    default:
      return <HiOutlineHeart className={cls} aria-hidden="true" />;
  }
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeFeature, setActiveFeature] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  // Continuous 3D fan-out & un-stack driven directly by mouse scroll
  const leftX = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const leftRotate = useTransform(scrollYProgress, [0, 1], [-8, -2]);
  const leftScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);

  const rightX = useTransform(scrollYProgress, [0, 1], [-36, 0]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [8, 2]);
  const rightScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className="w-full overflow-x-clip bg-[var(--color-primary-deep)] py-8 text-white lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mb-8 max-w-2xl lg:mb-10">
          <h2 className="font-display-title text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
            {data.title}
          </h2>
          <p className="mt-3 text-base text-emerald-100 opacity-85">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Scroll-Scrubbed 3D Fan-Out Photo Duo */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 py-4">
              <motion.div
                style={{ x: leftX, rotate: leftRotate, scale: leftScale }}
                whileHover={{ rotate: 0, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-2xl"
              >
                <Image
                  src={data.primaryImage}
                  alt={data.primaryImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                style={{ x: rightX, rotate: rightRotate, scale: rightScale }}
                whileHover={{ rotate: 0, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                className="relative mt-8 aspect-[3/4] overflow-hidden rounded-xl shadow-2xl"
              >
                <Image
                  src={data.secondaryImage}
                  alt={data.secondaryImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </motion.div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white border-opacity-15 pt-5">
              {data.stats.map((stat, idx) => (
                <div key={`${stat.id}-${idx}`}>
                  <div className="font-display-title text-xl font-bold text-[var(--color-accent)] sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs text-emerald-100 opacity-80">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive & Scroll-Driven Spotlight Feature Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.features.map((feature, idx) => {
                const isActive = activeFeature === idx;
                return (
                  <motion.div
                    key={`${feature.id}-${idx}`}
                    onMouseEnter={() => setActiveFeature(idx)}
                    onClick={() => setActiveFeature(idx)}
                    onViewportEnter={() => setActiveFeature(idx)}
                    viewport={{ amount: 0.6 }}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="relative cursor-pointer overflow-hidden rounded-xl border border-white border-opacity-15 p-6"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="why-spotlight-bg"
                        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                        className="absolute inset-0 bg-[var(--color-primary-dark)]"
                      />
                    )}

                    <div className="relative z-10">
                      <div className="flex items-center justify-between">
                        <motion.div
                          animate={{
                            scale: isActive ? 1.15 : 1,
                            rotate: isActive ? 6 : 0,
                          }}
                          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                          className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-deep)]"
                        >
                          <FeatureIcon icon={feature.icon} />
                        </motion.div>
                        <span className="font-display-title text-xs font-bold tracking-widest text-[var(--color-accent)]">
                          {feature.number}
                        </span>
                      </div>

                      <h3 className="font-display-title mt-4 text-lg font-bold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-emerald-100 opacity-85">
                        {feature.description}
                      </p>

                      <motion.div
                        animate={{ scaleX: isActive ? 1 : 0.2 }}
                        transition={{ duration: 0.3 }}
                        style={{ transformOrigin: 'left' }}
                        className="mt-4 h-0.5 w-full bg-[var(--color-accent)]"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
