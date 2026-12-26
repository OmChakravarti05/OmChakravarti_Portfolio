import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Download, Pause, Play, User } from 'lucide-react';
import { PERSONAL_INFO, PORTFOLIO_ASSETS, REEL_HIGHLIGHTS } from '../data/portfolio';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [hasClickedReel, setHasClickedReel] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncState = () => {
      const duration = audio.duration || 33;
      const current = audio.currentTime;
      setCurrentTime(current);
      setProgress(Math.min((current / duration) * 100, 100));

      const matchedIndex = REEL_HIGHLIGHTS.findIndex(
        (item) => current >= item.startTime && current < item.endTime
      );
      if (matchedIndex !== -1) {
        setActiveIndex(matchedIndex);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
      setActiveIndex(0);
      audio.currentTime = 0;
    };

    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('timeupdate', syncState);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    return () => {
      audio.removeEventListener('timeupdate', syncState);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
    };
  }, []);

  // Smooth 60fps progress & word highlight updates while playing
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;

    const tick = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        const duration = audio.duration || 33;
        const current = audio.currentTime;
        setCurrentTime(current);
        setProgress(Math.min((current / duration) * 100, 100));

        const matchedIndex = REEL_HIGHLIGHTS.findIndex(
          (item) => current >= item.startTime && current < item.endTime
        );
        if (matchedIndex !== -1) {
          setActiveIndex(matchedIndex);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const toggleReel = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      setHasClickedReel(true);
      try {
        await audio.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const circleRadius = 46;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-hero-crimson pt-24 pb-0 md:pt-28"
    >
      {/* Hidden Audio Narration Track for Play Reel */}
      <audio
        ref={audioRef}
        src={PORTFOLIO_ASSETS.reelAudio}
        preload="metadata"
        aria-label="Portfolio voice introduction"
      />
      {/* Subtle architectural dark vignette overlay for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140103]/80 via-[#140103]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#120103]/65 to-transparent"
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-center gap-10 px-6 md:px-10 lg:grid-cols-12 lg:gap-6">
        {/* Left Column: Oversized Editorial Lockup matching reference */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-white/75"
          >
            Portfolio of {PERSONAL_INFO.name}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="font-display text-[clamp(3.25rem,7.2vw,6.25rem)] font-black leading-[0.92] tracking-[-0.03em] text-white"
          >
            <span className="block">{PERSONAL_INFO.heroSolid}</span>
            <span className="block hero-outline-text mt-1">{PERSONAL_INFO.heroOutlineTop}</span>
            <span className="block hero-outline-text">{PERSONAL_INFO.heroOutlineBottom}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-5 font-mono text-xs md:text-[13px] tracking-wide text-white/85"
          >
            {PERSONAL_INFO.roleLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-[500px] text-[15px] leading-relaxed text-white/80"
          >
            {PERSONAL_INFO.heroIntro}
          </motion.p>

          {/* Primary & Secondary CTAs matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-[#0A0A0A] whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>

            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right Column: Card-free Portrait + Signature Play Reel Control */}
        <div className="relative lg:col-span-5 flex items-end justify-center self-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="relative w-full max-w-[520px] lg:max-w-none lg:w-[118%] lg:-ml-[10%]"
          >
            {PORTFOLIO_ASSETS.profileImage ? (
              <div className="relative w-full aspect-[3/4] lg:h-[calc(100svh-5rem)] lg:max-h-[820px] lg:aspect-auto">
                <img
                  src={PORTFOLIO_ASSETS.profileImage}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top select-none [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_85%,transparent_100%)]"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent 0%, black 20%, black 85%, transparent 100%)',
                  }}
                />
              </div>
            ) : (
              <div className="flex aspect-[3/4] w-full flex-col items-center justify-center text-white/60">
                <User className="h-16 w-16" strokeWidth={1.2} />
              </div>
            )}

            {/* Signature Circular Play/Pause Intro Reel Button from reference */}
            <div className="absolute right-3 sm:right-6 bottom-16 sm:bottom-20 z-20 flex flex-col items-center">
              {/* Floating "Click me" Pop-up Highlight Bubble */}
              <AnimatePresence>
                {!hasClickedReel && !isPlaying && (
                  <motion.button
                    type="button"
                    onClick={toggleReel}
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{
                      opacity: 1,
                      y: [0, -6, 0],
                      scale: 1,
                    }}
                    exit={{ opacity: 0, y: -6, scale: 0.9 }}
                    transition={{
                      opacity: { duration: 0.35, delay: 0.5 },
                      scale: { duration: 0.35, delay: 0.5 },
                      y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.85 },
                    }}
                    aria-label="Click to play intro voice reel"
                    className="relative mb-3 rounded-full bg-white px-4 py-1.5 font-display text-xs font-bold tracking-wide text-[#0A0A0A] whitespace-nowrap shadow-[0_10px_28px_rgba(0,0,0,0.45)] cursor-pointer hover:bg-[#EE0F29] hover:text-white transition-colors"
                  >
                    Click me
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 -bottom-1.5 h-3 w-3 -translate-x-1/2 rotate-45 bg-inherit"
                    />
                  </motion.button>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={toggleReel}
                aria-label={isPlaying ? 'Pause intro highlights' : 'Play intro highlights'}
                aria-pressed={isPlaying}
                className="group relative flex h-[96px] w-[96px] sm:h-[108px] sm:w-[108px] items-center justify-center rounded-full bg-black/55 backdrop-blur-md transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
              >
                {/* Soft expanding highlight ring before first play */}
                {!hasClickedReel && !isPlaying && (
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-white/70"
                    animate={{ scale: [1, 1.24], opacity: [0.65, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
                <svg
                  className="absolute inset-0 h-full w-full -rotate-90"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r={circleRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={circleRadius}
                    fill="none"
                    stroke="#EE0F29"
                    strokeWidth="2.8"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                </svg>

                {isPlaying ? (
                  <Pause className="h-7 w-7 fill-[#EE0F29] text-[#EE0F29]" />
                ) : (
                  <Play className="h-7 w-7 translate-x-0.5 fill-white text-white transition-colors group-hover:fill-[#EE0F29] group-hover:text-[#EE0F29]" />
                )}
              </button>
              <span className="mt-2.5 font-mono text-[10px] tracking-[0.22em] uppercase text-white/75">
                {isPlaying ? 'Pause Reel' : 'Play Reel'}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Reel Caption Overlay with Word-by-Word Motion & Live Waveform */}
      <AnimatePresence mode="wait">
        {isPlaying && (() => {
          const activeCaption = REEL_HIGHLIGHTS[activeIndex];
          const words = activeCaption.text.split(' ');
          const segDuration = Math.max(activeCaption.endTime - activeCaption.startTime, 0.1);
          const segProgress = Math.max(
            0,
            Math.min(1, (currentTime - activeCaption.startTime) / segDuration)
          );
          const activeWordIdx = Math.min(
            words.length - 1,
            Math.floor(segProgress * words.length)
          );

          return (
            <motion.div
              key={activeCaption.id}
              initial={{ opacity: 0, y: 18, scale: 0.96, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, scale: 0.97, filter: 'blur(4px)' }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-x-0 bottom-14 z-30 flex justify-center px-6"
            >
              <div className="relative w-full max-w-[700px] overflow-hidden rounded-2xl border border-white/15 bg-black/78 px-6 pt-3 pb-4 text-center backdrop-blur-md shadow-[0_18px_48px_rgba(0,0,0,0.52)]">
                {/* Top micro header: live crimson equalizer bars + segment label */}
                <div className="mb-2 flex items-center justify-center gap-2.5">
                  <div className="flex h-3 items-end gap-[2.5px]" aria-hidden="true">
                    {[0.6, 1, 0.75, 0.9].map((peak, i) => (
                      <motion.span
                        key={i}
                        className="w-[2.5px] rounded-full bg-[#EE0F29]"
                        animate={{
                          scaleY: [0.25, peak, 0.35, peak * 0.85, 0.25],
                        }}
                        transition={{
                          duration: 0.75 + i * 0.12,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.08,
                        }}
                        style={{ height: '100%', transformOrigin: 'bottom' }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                    {activeCaption.label}
                  </span>
                </div>

                {/* Word-by-word kinetic subtitle reveal synced to spoken audio */}
                <p className="text-[14px] sm:text-[15px] leading-relaxed font-medium tracking-[-0.01em]">
                  {words.map((word, idx) => {
                    const isSpoken = idx < activeWordIdx;
                    const isCurrent = idx === activeWordIdx;
                    return (
                      <motion.span
                        key={`${activeCaption.id}-${idx}`}
                        animate={{
                          opacity: isCurrent ? 1 : isSpoken ? 0.92 : 0.38,
                          y: isCurrent ? -1.5 : 0,
                          color: isCurrent
                            ? '#FFFFFF'
                            : isSpoken
                            ? 'rgba(255,255,255,0.92)'
                            : 'rgba(255,255,255,0.45)',
                        }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="inline-block mr-[0.3em]"
                      >
                        {word}
                      </motion.span>
                    );
                  })}
                </p>

                {/* Thin gliding crimson segment progress indicator */}
                <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10">
                  <motion.div
                    className="h-full bg-[#EE0F29]"
                    style={{
                      width: `${segProgress * 100}%`,
                      transformOrigin: 'left',
                    }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Bottom Scroll Affordance */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center">
        <button
          type="button"
          onClick={scrollToAbout}
          className="pointer-events-auto group flex flex-col items-center gap-1.5 text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white cursor-pointer"
          aria-label="Scroll to About section"
        >
          <span className="font-mono text-[10px] tracking-[0.26em] uppercase">Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
        </button>
      </div>
    </section>
  );
};
