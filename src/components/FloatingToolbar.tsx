import React, { useEffect, useState } from 'react';
import { ArrowUp, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { SubstackIcon } from './SubstackIcon';

interface FloatingToolbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

const SECTION_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const FloatingToolbar: React.FC<FloatingToolbarProps> = ({
  activeSection,
  onOpenResume,
}) => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 420);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      aria-label="Quick navigation toolbar"
      className="no-print fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-center gap-3 rounded-full border border-white/15 bg-[#101012]/90 px-2.5 py-4 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
    >
      {/* Section indicator dots */}
      <div className="flex flex-col items-center gap-2.5 pb-3 border-b border-white/10">
        {SECTION_LINKS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpTo(sec.id)}
              title={sec.label}
              aria-label={`Jump to ${sec.label}`}
              className="group relative flex h-4 w-4 items-center justify-center focus-visible:outline-2 focus-visible:outline-white rounded-full"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-[#EE0F29]'
                    : 'h-1.5 w-1.5 bg-white/35 group-hover:bg-white'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Quick actions */}
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={onOpenResume}
          title="Resume"
          aria-label="Open Resume Preview"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-[#EE0F29] hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <FileText className="h-4 w-4" />
        </button>
        <a
          href={PERSONAL_INFO.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          aria-label="Open LinkedIn profile"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href={PERSONAL_INFO.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          aria-label="Open GitHub profile"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={PERSONAL_INFO.substackUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Substack"
          aria-label="Open Substack profile"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <SubstackIcon className="h-3.5 w-3.5" />
        </a>
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          title="Email"
          aria-label="Send Email"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <Mail className="h-4 w-4" />
        </a>
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title="Back to top"
            aria-label="Scroll back to top"
            className="mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-[#EE0F29] hover:border-[#EE0F29] focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>
    </aside>
  );
};
