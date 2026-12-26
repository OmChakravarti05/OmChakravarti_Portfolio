import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="relative w-full bg-white py-24 md:py-32 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          {/* Left: Oversized Editorial Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#EE0F29]">
              Academic Background
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-black leading-[1.02] tracking-[-0.03em] text-[#0A0A0A]">
              Education
            </h2>
            <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-[#52525B]">
              Strong quantitative and computational training underpinning practical machine learning,
              SQL analytics, and applied AI systems work.
            </p>
          </motion.div>

          {/* Right: Structured Single Elevation Academic Record */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 rounded-[28px] border border-black/10 bg-[#FAFAFA] p-8 md:p-11"
          >
            <div className="flex flex-wrap items-start justify-between gap-6 border-b border-black/10 pb-8">
              <div>
                <div className="flex items-center gap-2.5 text-[#EE0F29]">
                  <GraduationCap className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-[0.18em]">
                    Undergraduate Degree
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#0A0A0A]">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1.5 text-base font-medium text-[#52525B]">
                  {EDUCATION.institution}
                </p>
              </div>

              <div className="flex flex-col sm:items-end">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#71717A]">
                  Final CGPI
                </span>
                <p className="mt-1 font-display text-4xl md:text-5xl font-black leading-none text-[#EE0F29] tabular-nums">
                  {EDUCATION.cgpi}
                  <span className="text-lg font-semibold text-[#71717A]"> / {EDUCATION.scale}</span>
                </p>
                <p className="mt-2 font-mono text-xs text-[#52525B] tabular-nums">
                  Class of {EDUCATION.graduationYear}
                </p>
              </div>
            </div>

            <div className="mt-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#71717A]">
                Core Focus Areas
              </p>
              <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {EDUCATION.focusAreas.map((area) => (
                  <div key={area} className="flex items-center gap-2.5 text-sm text-[#27272A]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#EE0F29]" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
