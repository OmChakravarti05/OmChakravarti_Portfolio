import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCE } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-graph-paper py-24 md:py-32 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Centered Editorial Heading */}
        <div className="mx-auto max-w-[680px] text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#EE0F29]">
            Career Path
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-black leading-[1.02] tracking-[-0.03em] text-[#0A0A0A]">
            Professional Experience
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4A4A52]">
            Progression at NMD InfoTech alongside academic grounding in Data Science at Mumbai
            University.
          </p>
        </div>

        {/* Desktop Curved SVG Timeline + Pinned Tilted Crimson Cards (matching frames 05, 06, 14) */}
        <div className="relative mt-16 md:mt-24">
          {/* Winding SVG Crimson Path (Desktop only) */}
          <svg
            viewBox="0 0 1000 1060"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            aria-hidden="true"
          >
            {/* Dashed subtle guide track */}
            <path
              d="M 520 10 C 780 90, 820 260, 620 340 C 340 450, 180 510, 360 660 C 520 790, 820 780, 640 990"
              fill="none"
              stroke="rgba(10,10,10,0.12)"
              strokeWidth="2.5"
              strokeDasharray="8 10"
            />
            {/* Animated scroll-drawn crimson path */}
            <motion.path
              d="M 520 10 C 780 90, 820 260, 620 340 C 340 450, 180 510, 360 660 C 520 790, 820 780, 640 990"
              fill="none"
              stroke="#EE0F29"
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>

          {/* Mobile Vertical Crimson Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-[2px] bg-[#EE0F29]/30 lg:hidden"
          />

          <div className="relative z-10 flex flex-col gap-12 lg:gap-20">
            {EXPERIENCE.map((item, idx) => {
              const isRight = item.align === 'right';
              return (
                <div
                  key={item.index}
                  className={`relative pl-12 lg:pl-0 lg:flex ${
                    isRight ? 'lg:justify-end' : 'lg:justify-start'
                  }`}
                >
                  {/* Mobile timeline pin dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[11px] top-10 h-3 w-3 rounded-full bg-[#EE0F29] ring-4 ring-white lg:hidden"
                  />

                  {/* Signature Tilted Crimson Pinned Card */}
                  <motion.article
                    initial={{ opacity: 0, y: 28, rotate: 0 }}
                    whileInView={{ opacity: 1, y: 0, rotate: item.tiltDeg }}
                    viewport={{ once: true, amount: 0.3 }}
                    whileHover={{ rotate: 0, scale: 1.015 }}
                    transition={{ type: 'spring', stiffness: 190, damping: 20, delay: idx * 0.05 }}
                    className={`relative w-full lg:w-[50%] max-w-[540px] rounded-[28px] bg-[#F51428] p-8 md:p-10 text-white shadow-[0_28px_65px_rgba(238,15,41,0.28)] ${
                      isRight ? 'lg:mr-8' : 'lg:ml-8'
                    }`}
                  >
                    {/* Top-center white eyelet hole matching frame_05 / frame_06 */}
                    <div
                      aria-hidden="true"
                      className="mx-auto mb-5 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-inner"
                    >
                      <span className="h-2 w-2 rounded-full bg-neutral-300" />
                    </div>

                    {/* Italic Display Index Numeral */}
                    <p className="font-mono text-4xl font-medium italic leading-none text-white/55 tabular-nums">
                      {item.index}
                    </p>

                    <h3 className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                      {item.role}
                    </h3>

                    <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-white/85">
                      {item.organization} · {item.period}
                    </p>

                    <p className="mt-4 text-[15px] leading-relaxed text-white/95">
                      {item.description}
                    </p>

                    <p className="mt-6 border-t border-white/20 pt-4 font-mono text-[11px] tracking-wide text-white/80">
                      {item.tools.join(' · ')}
                    </p>
                  </motion.article>
                </div>
              );
            })}
          </div>

          {/* Signature Italic Closing Note matching video 00:28–00:29 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="mt-20 flex flex-col items-center text-center"
          >
            <p className="font-display text-3xl sm:text-4xl font-extrabold italic tracking-tight text-[#EE0F29]">
              Always learning, always building!
            </p>
            <svg
              viewBox="0 0 120 22"
              className="mt-2 h-5 w-28 text-[#EE0F29]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 6 C 42 20, 78 20, 108 6"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M100 3 L 109 6 L 104 14"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
