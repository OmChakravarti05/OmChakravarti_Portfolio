import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILLS } from '../data/portfolio';
import { SkillCategory } from '../types/portfolio';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Data & BI',
  'Machine Learning',
  'GenAI & RAG',
  'Backend & Data Eng',
];

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS;
    return SKILLS.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="skills"
      className="relative w-full bg-graph-paper py-24 md:py-32 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#EE0F29]">
              Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,5vw,4rem)] font-black leading-[1.02] tracking-[-0.03em] text-[#0A0A0A]">
              Tools &amp; Technologies
            </h2>
          </div>

          <p className="max-w-[420px] text-[15px] leading-relaxed text-[#4A4A52]">
            Focused across exploratory data analysis, predictive modeling, retrieval-augmented
            generation, and dependable data engineering pipelines.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-black/10 pb-4"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[40px] rounded-full px-5 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE0F29] ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white'
                    : 'bg-black/[0.04] text-[#3F3F46] hover:bg-black/[0.09] hover:text-[#0A0A0A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Animated Skill Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.article
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white px-6 py-5 transition-colors duration-200 hover:border-[#EE0F29]"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] transition-colors group-hover:text-[#EE0F29]">
                    {skill.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#0A0A0A]">
                    {skill.name}
                  </h3>
                </div>

                <div className="mt-4 h-[2px] w-8 bg-black/10 transition-all duration-300 group-hover:w-full group-hover:bg-[#EE0F29]" />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
