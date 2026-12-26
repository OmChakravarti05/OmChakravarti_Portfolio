import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  PERSONAL_INFO,
  PORTFOLIO_ASSETS,
  PROJECTS,
  SKILLS,
} from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 md:p-8 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[820px] flex-col overflow-hidden rounded-[24px] border border-white/15 bg-white text-[#0A0A0A] shadow-2xl"
          >
            {/* Top Modal Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-black/10 bg-[#F7F7F8] px-6 py-4">
              <div>
                <h3 id="resume-modal-title" className="font-display text-lg font-bold text-[#0A0A0A]">
                  Resume Summary
                </h3>
                <p className="text-xs text-[#52525B]">
                  {PORTFOLIO_ASSETS.resumePdfUrl
                    ? 'Previewing profile summary or download the PDF file below.'
                    : 'Placeholder summary ready to print or save as PDF until your PDF file is linked.'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {PORTFOLIO_ASSETS.resumePdfUrl && (
                  <a
                    href={PORTFOLIO_ASSETS.resumePdfUrl}
                    download
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#EE0F29] px-4 py-2 text-xs font-semibold text-white hover:bg-[#d80d24]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EE0F29] transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] hover:bg-black/10 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Document */}
            <div id="printable-resume" className="overflow-y-auto px-7 py-8 sm:px-10 sm:py-10 text-[#0A0A0A]">
              {/* Header */}
              <div className="border-b-2 border-[#EE0F29] pb-5">
                <h2 className="font-display text-3xl font-black tracking-tight text-[#0A0A0A]">
                  {PERSONAL_INFO.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#EE0F29]">
                  {PERSONAL_INFO.roleLine}
                </p>
                <p className="mt-2 font-mono text-[11px] text-[#52525B]">
                  {PERSONAL_INFO.email} · {PERSONAL_INFO.linkedinDisplay} ·{' '}
                  {PERSONAL_INFO.githubDisplay} · {PERSONAL_INFO.substackDisplay}
                </p>
              </div>

              {/* Education */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#EE0F29]">
                  Education
                </h4>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-[#0A0A0A]">
                    {EDUCATION.degree} — {EDUCATION.institution}
                  </p>
                  <p className="font-mono text-xs text-[#52525B] tabular-nums">
                    {EDUCATION.graduationYear} · CGPI {EDUCATION.cgpi}/{EDUCATION.scale}
                  </p>
                </div>
              </div>

              {/* Experience */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#EE0F29]">
                  Experience
                </h4>
                <div className="mt-3 space-y-4">
                  {EXPERIENCE.slice(0, 2).map((exp) => (
                    <div key={exp.index}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[#0A0A0A]">
                          {exp.role} — {exp.organization}
                        </p>
                        <p className="font-mono text-xs text-[#52525B]">{exp.period}</p>
                      </div>
                      <ul className="mt-1.5 list-disc pl-5 text-xs leading-relaxed text-[#3F3F46] space-y-1">
                        {exp.responsibilities.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Projects */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#EE0F29]">
                  Selected Projects
                </h4>
                <div className="mt-3 space-y-3">
                  {PROJECTS.filter((p) => p.featured).map((proj) => (
                    <div key={proj.id}>
                      <p className="text-sm font-semibold text-[#0A0A0A]">
                        {proj.title}{' '}
                        {proj.status === 'In Development' && (
                          <span className="font-mono text-[10px] text-[#EE0F29]">
                            (In Development)
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#3F3F46]">
                        {proj.shortDescription}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#71717A]">
                        {proj.stack.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#EE0F29]">
                  Technical Skills
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#3F3F46]">
                  {SKILLS.map((s) => s.name).join(' · ')}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
