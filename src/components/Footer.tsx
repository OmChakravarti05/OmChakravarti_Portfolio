import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { SubstackIcon } from './SubstackIcon';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="no-print w-full bg-[#060606] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1320px] px-6 pt-16 pb-10 md:px-10">
        {/* 3-Column Editorial Layout matching frame_16 */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: Core Domains */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              Focus Areas
            </p>
            <ul className="mt-4 space-y-2 font-mono text-xs uppercase tracking-wider text-white/80">
              <li>Data Science</li>
              <li>AI &amp; GenAI Engineering</li>
              <li>Data Analytics &amp; BI</li>
              <li>RAG &amp; ML Pipelines</li>
            </ul>
          </div>

          {/* Column 2: Featured Links */}
          <div className="md:text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              Portfolio
            </p>
            <p className="mt-4 font-display text-xl font-semibold text-white">
              Featured Case Studies
            </p>
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="mt-2 inline-block border-b border-white/40 pb-0.5 font-mono text-xs uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-[#EE0F29] hover:text-[#EE0F29] cursor-pointer"
            >
              View Projects
            </button>
          </div>

          {/* Column 3: Status & Social */}
          <div className="md:text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              Status
            </p>
            <p className="mt-4 font-display text-xl font-medium text-white">
              {PERSONAL_INFO.availability}
            </p>
            <p className="mt-1 font-mono text-xs text-white/50">{PERSONAL_INFO.location}</p>
            <div className="mt-4 flex items-center gap-4 md:justify-end">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/60 transition-colors hover:text-[#EE0F29]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-white/60 transition-colors hover:text-[#EE0F29]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Substack"
                className="text-white/60 transition-colors hover:text-[#EE0F29]"
              >
                <SubstackIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email"
                className="text-white/60 transition-colors hover:text-[#EE0F29]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Oversized Bold Centered Editorial Anchor (matching video 00:38, zero fabricated phone number) */}
        <div className="mt-14 border-t border-white/10 pt-10 text-center">
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="font-display text-[clamp(2.6rem,9.5vw,7.5rem)] font-black leading-[0.9] tracking-[-0.04em] text-white transition-colors duration-200 hover:text-[#EE0F29] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
          >
            Let&apos;s Connect.
          </button>
        </div>

        {/* Bottom Copyright & Underlined Email Row matching video 00:38 */}
        <div className="mt-10 flex flex-col items-center gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p className="font-mono text-[11px]">
            © 2026 {PERSONAL_INFO.name}. All rights reserved.
          </p>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="border-b border-white/40 pb-0.5 font-mono text-xs text-white/85 transition-colors hover:border-[#EE0F29] hover:text-[#EE0F29]"
          >
            {PERSONAL_INFO.email}
          </a>

          <p className="font-display font-bold text-white/85">
            {PERSONAL_INFO.shortMark}
            <span className="text-[#EE0F29]">.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
