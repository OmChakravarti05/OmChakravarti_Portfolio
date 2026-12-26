import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { SubstackIcon } from './SubstackIcon';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#0D0D0E] py-24 md:py-32 text-white border-t border-white/10"
    >
      {/* Subtle crimson ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-[#EE0F29]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Headline & Resume Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#EE0F29]">
              Get In Touch
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-black leading-[0.98] tracking-[-0.03em] text-white">
              Let&apos;s build
              <span className="block text-[#EE0F29]">something smart.</span>
            </h2>
            <p className="mt-5 max-w-[480px] text-[15px] leading-relaxed text-white/75">
              Open to Data Science, AI &amp; GenAI Engineering, and Data Analyst roles as well as
              thoughtful analytical collaborations. Reach out directly through any channel.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#EE0F29] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <Download className="h-4 w-4" />
                Resume Preview &amp; Download
              </button>
            </div>
          </motion.div>

          {/* Right Column: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10"
          >
            {/* Email row with Copy button */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center gap-3.5 text-white transition-colors hover:text-[#FF475B]"
              >
                <Mail className="h-5 w-5 text-[#EE0F29]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                    Email
                  </p>
                  <p className="text-sm sm:text-base font-medium">{PERSONAL_INFO.email}</p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-white/80 transition-colors hover:bg-white hover:text-[#0A0A0A] cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#EE0F29]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            {/* LinkedIn */}
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-5 text-white transition-colors hover:text-[#FF475B]"
            >
              <div className="flex items-center gap-3.5">
                <Linkedin className="h-5 w-5 text-[#EE0F29]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                    LinkedIn
                  </p>
                  <p className="text-sm sm:text-base font-medium">
                    {PERSONAL_INFO.linkedinDisplay}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-white/45">Visit ↗</span>
            </a>

            {/* GitHub */}
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-5 text-white transition-colors hover:text-[#FF475B]"
            >
              <div className="flex items-center gap-3.5">
                <Github className="h-5 w-5 text-[#EE0F29]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                    GitHub
                  </p>
                  <p className="text-sm sm:text-base font-medium">
                    {PERSONAL_INFO.githubDisplay}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-white/45">Visit ↗</span>
            </a>

            {/* Substack */}
            <a
              href={PERSONAL_INFO.substackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-5 text-white transition-colors hover:text-[#FF475B]"
            >
              <div className="flex items-center gap-3.5">
                <SubstackIcon className="h-[18px] w-[18px] text-[#EE0F29]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                    Substack
                  </p>
                  <p className="text-sm sm:text-base font-medium">
                    {PERSONAL_INFO.substackDisplay}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-white/45">Visit ↗</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
