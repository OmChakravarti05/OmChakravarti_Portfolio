import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Boxes,
  BrainCircuit,
  Code2,
  Container,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Snowflake,
  Sparkles,
  User,
  Workflow,
} from 'lucide-react';
import { CORE_TECH_LOGOS, EDUCATION, PERSONAL_INFO, PORTFOLIO_ASSETS } from '../data/portfolio';

const TECH_ICONS = [
  Code2,
  Database,
  BarChart3,
  BrainCircuit,
  Sparkles,
  Layers,
  Container,
  GitBranch,
  Workflow,
  Cpu,
  Snowflake,
  Boxes,
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-[#EE0F29] text-white"
    >
      {/* Top Hanging Lanyard & Conference Pass Area matching frame_03, frame_12, frame_15 */}
      <div className="relative mx-auto max-w-[1320px] px-6 pt-20 pb-24 md:px-10 md:pt-28 md:pb-28">
        {/* Subtle decorative dark geometric stars matching reference crimson section */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-10 top-14 h-7 w-7 text-[#8A0010]/70 hidden sm:block"
          fill="currentColor"
        >
          <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute right-14 top-28 h-8 w-8 text-[#8A0010]/60 hidden sm:block"
          fill="currentColor"
        >
          <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
        </svg>

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Hanging Conference Pass ID Card */}
          <div className="relative flex justify-center lg:col-span-5">
            {/* Draggable Lanyard Strap + Conference Pass matching video 00:08–00:13 */}
            <motion.div
              drag
              dragSnapToOrigin
              dragElastic={0.35}
              dragTransition={{ bounceStiffness: 260, bounceDamping: 16 }}
              whileDrag={{ scale: 1.03, rotate: 2, cursor: 'grabbing' }}
              className="flex flex-col items-center cursor-grab select-none touch-none"
              style={{ transformOrigin: 'top center' }}
              title="Drag the pass to swing it"
            >
              <div className="-mt-20 md:-mt-28 h-24 md:h-32 w-3.5 bg-[#0A0A0A]" aria-hidden="true" />
              {/* Metallic Clasp */}
              <div className="relative z-10 -mt-1 flex flex-col items-center" aria-hidden="true">
                <div className="h-5 w-5 rounded-full border-[3px] border-[#38383C] bg-[#66666E]" />
                <div className="-mt-1 h-4 w-3 rounded-b bg-[#27272A]" />
              </div>

              {/* Tilted Dark Badge Card */}
              <motion.div
                initial={{ opacity: 0, rotate: -6, y: 24 }}
                whileInView={{ opacity: 1, rotate: -3.5, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                className="relative -mt-2 w-full max-w-[300px] rounded-[22px] border border-white/10 bg-[#121214] p-5 text-white shadow-[0_32px_70px_rgba(0,0,0,0.42)]"
              >
                {/* Top pass slot + iridescent sticker */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="h-2.5 w-11 rounded-full bg-black/80 mx-auto translate-x-4" aria-hidden="true" />
                  <div
                    aria-hidden="true"
                    className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#f5d0fe] via-[#a5f3fc] to-[#fde68a] opacity-85"
                  />
                </div>

                {/* Pass Header */}
                <div className="text-center">
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/55">
                    Data Science Profile Pass
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[#EE0F29]">
                    {PERSONAL_INFO.shortMark} · Mumbai University
                  </p>
                </div>

                {/* Portrait Thumbnail */}
                <div className="mx-auto mt-4 h-36 w-36 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#2b1d20] to-[#191214]">
                  {PORTFOLIO_ASSETS.profileImage ? (
                    <img
                      src={PORTFOLIO_ASSETS.profileImage}
                      alt={PERSONAL_INFO.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top contrast-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-white/60">
                      <User className="h-12 w-12" strokeWidth={1.3} />
                      <span className="mt-1.5 font-mono text-[9px] uppercase tracking-wider text-white/45">
                        Photo Slot
                      </span>
                    </div>
                  )}
                </div>

                {/* Identity inside pass */}
                <div className="mt-4 text-center">
                  <h3 className="font-display text-lg font-extrabold tracking-tight text-white uppercase">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#EE0F29]">
                    Data Scientist · AI & GenAI
                  </p>
                </div>

                {/* Minimal barcode + metadata */}
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5">
                  <div className="flex items-end gap-[2px] h-5" aria-hidden="true">
                    {[3, 1, 2, 1, 3, 2, 1, 1, 3, 2, 1, 2].map((w, i) => (
                      <span
                        key={i}
                        className="block h-full bg-white/75"
                        style={{ width: `${w}px` }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] tracking-wider text-white/55 tabular-nums">
                    CGPI {EDUCATION.cgpi} · {EDUCATION.graduationYear}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Oversized Black "Hello!" & Editorial Intro */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5 }}
              className="font-display text-[clamp(3.75rem,8vw,6.75rem)] font-black leading-[0.9] tracking-[-0.04em] text-[#0A0A0A]"
            >
              Hello!
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-7 space-y-5 max-w-[650px] text-[17px] leading-[1.7] text-white/95"
            >
              <p>
                I&apos;m <strong className="font-bold text-[#0A0A0A]">{PERSONAL_INFO.name}</strong>, a
                Data Scientist, AI &amp; GenAI Engineer, and Data Analyst focused on turning raw
                datasets into reliable models, retrieval-augmented workflows, and clear business
                reporting.
              </p>
              <p className="text-white/88">
                Graduating with a <strong className="font-semibold text-white">{EDUCATION.degree}</strong>{' '}
                from <strong className="font-semibold text-white">{EDUCATION.institution}</strong> ({EDUCATION.graduationYear})
                with a Final CGPI of <strong className="font-semibold text-white tabular-nums">{EDUCATION.cgpi}</strong>,
                I combine structured analytical rigor with hands-on experience in Python, SQL,
                machine learning, Power BI, and local-first LLM architectures.
              </p>
            </motion.div>

            {/* Clean unboxed academic/profile metadata strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-9 grid grid-cols-1 gap-6 border-t border-black/20 pt-7 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0A0A0A]/75">
                  Degree
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  {EDUCATION.degree}
                </p>
                <p className="text-sm text-white/80">{EDUCATION.institution}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0A0A0A]/75">
                  Final CGPI
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#0A0A0A] tabular-nums">
                  {EDUCATION.cgpi}
                  <span className="text-sm font-semibold text-white/80"> / {EDUCATION.scale}</span>
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0A0A0A]/75">
                  Graduation
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
                  {EDUCATION.graduationYear}
                </p>
              </div>
            </motion.div>

            {/* Core Technologies Row matching frame_15 */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-9 border-t border-black/20 pt-6"
            >
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0A0A]/80">
                Core Technologies
              </p>
              <div className="flex flex-wrap items-center gap-6">
                {CORE_TECH_LOGOS.map((label, idx) => {
                  const Icon = TECH_ICONS[idx % TECH_ICONS.length];
                  return (
                    <div
                      key={label}
                      className="flex items-center gap-2 text-[#0A0A0A] transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <Icon className="h-5 w-5" strokeWidth={2} />
                      <span className="font-display text-sm font-bold">{label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Signature Scalloped Wave to Geometric Sawtooth Cut Divider matching frame_15 */}
      <div className="relative -mb-px w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 86"
          preserveAspectRatio="none"
          className="block h-[54px] w-full sm:h-[72px] md:h-[86px]"
        >
          <path
            d="M0,40 C48,40 60,72 108,72 C156,72 168,36 216,36 C264,36 276,74 324,74 C372,74 384,38 432,38 C480,38 492,76 540,76 C588,76 600,32 648,32 L678,32 L696,76 L746,76 L764,32 L814,32 L832,76 L882,76 L900,32 L950,32 L968,76 L1018,76 L1036,32 L1086,32 L1104,76 L1154,76 L1172,32 L1222,32 L1240,76 L1290,76 L1308,32 L1358,32 L1376,76 L1440,76 L1440,86 L0,86 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
};
