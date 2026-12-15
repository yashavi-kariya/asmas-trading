import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ChevronDown, Globe, ShieldCheck } from 'lucide-react';
import { SafeImage } from './SafeImage.jsx';

const TRUST_ICONS = [ShieldCheck, CheckCircle2, Globe];

export const HeroSection = ({
  slides,
  onExploreProducts,
  onOpenContact,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  const currentSlide = slides[activeIndex] ?? slides[0];
  if (!currentSlide) return null;

  const primaryWords = currentSlide.headingPrimary.split(' ');
  const highlightWords = currentSlide.headingHighlight.split(' ');

  return (
    <section
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured Trading Highlights"
      className="relative w-full overflow-hidden bg-[#F8F4ED] min-h-[540px] sm:min-h-[590px] lg:min-h-[640px] flex items-center"
    >
      {/* Background Photographic Stage with Smooth Crossfade & Subtle Ken Burns Zoom */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1.01 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0"
        >
          <motion.div
            animate={{ scale: [1, 1.045, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full"
          >
            <SafeImage
              src={currentSlide.image}
              alt={currentSlide.imageAlt}
              loading="eager"
              className="w-full h-full object-cover object-right lg:object-[72%_center]"
            />
          </motion.div>
          {/* Left-side warm cream readability scrim so dark navy headings maintain crisp contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#F8F4ED] via-[#F8F4ED]/90 sm:via-[#F8F4ED]/82 lg:via-[#F8F4ED]/72 to-[#F8F4ED]/15 lg:to-transparent"
          />
          {/* Soft top light veil for seamless header blend */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/55 to-transparent"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Floating Decorative Shapes & Top-Left Architectural Accent */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: -24, y: -24 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute top-0 left-0 z-[2] w-64 sm:w-80 lg:w-[400px] overflow-hidden"
      >
        <svg viewBox="0 0 360 180" fill="none" className="w-full h-auto">
          <path
            d="M0 0 H290 C210 52, 118 96, 0 132 Z"
            fill="#0F172B"
            opacity="0.11"
          />
          <path
            d="M0 0 H210 C150 38, 82 68, 0 92 Z"
            fill="#C87943"
            opacity="0.18"
          />
          <path
            d="M0 0 H130 C92 22, 48 40, 0 54 Z"
            fill="#0F172B"
            opacity="0.88"
          />
        </svg>
      </motion.div>

      {/* Subtle Top-Left Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:grid grid-cols-6 gap-2.5 absolute top-8 left-12 z-[2] opacity-35"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            animate={{ opacity: [0.3, 0.85, 0.3] }}
            transition={{ duration: 3.5, delay: (i % 6) * 0.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-[#0F172B]"
          />
        ))}
      </div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-16 -left-16 w-80 h-80 rounded-full bg-[#C87943]/12 blur-2xl z-[1]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/4 left-[36%] w-56 h-56 rounded-full bg-[#0F172B]/8 blur-2xl z-[1]"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pt-16 sm:pb-32 lg:py-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl lg:max-w-[590px]"
          >
            {/* Animated Location & Credibility Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0F172B]/8 border border-[#0F172B]/14 backdrop-blur-xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C87943] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C87943]" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-[#0F172B]">
                Muscat &amp; Sohar, Oman · GCC Industrial Supply
              </span>
            </motion.div>

            {/* Staggered Word-by-Word Display Headline */}
            <h1 className="font-display font-extrabold tracking-tight leading-[1.09] text-balance text-[clamp(2.25rem,4.4vw,3.65rem)] text-[#0F172B]">
              <span className="block">
                {primaryWords.map((word, idx) => (
                  <motion.span
                    key={`p-${idx}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block mr-[0.26em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="block text-[#C87943] mt-1">
                {highlightWords.map((word, idx) => (
                  <motion.span
                    key={`h-${idx}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.48,
                      delay: (primaryWords.length + idx) * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block mr-[0.26em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-base sm:text-lg lg:text-[21px] font-semibold text-[#0F172B]/90 leading-snug max-w-lg"
            >
              {currentSlide.subtitle}
            </motion.p>

            {/* Three Trust Indicators with Sequential Entrance */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              {currentSlide.trustIndicators.map((label, idx) => {
                const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
                return (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.38 + idx * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172B]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#0F172B] text-white inline-flex items-center justify-center shrink-0 shadow-xs">
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="whitespace-nowrap">{label}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                onClick={onExploreProducts}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C87943] hover:bg-[#AA5927] text-white text-sm sm:text-[15px] font-semibold shadow-[0_8px_22px_rgba(196,106,50,0.34)] transition-colors cursor-pointer group whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C87943]"
              >
                <span>{currentSlide.primaryCtaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                onClick={onOpenContact}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/90 hover:bg-[#0F172B] text-[#0F172B] hover:text-white border border-[#0F172B]/55 text-sm sm:text-[15px] font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F172B]"
              >
                {currentSlide.secondaryCtaLabel}
              </motion.button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Navigation Dots & Animated Scroll Cue */}
      {slides.length > 1 && (
        <div
          role="tablist"
          aria-label="Hero banner slides"
          className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5"
        >
          {slides.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`View slide ${idx + 1}: ${slide.headingPrimary} ${slide.headingHighlight}`}
                onClick={() => setActiveIndex(idx)}
                className="p-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943] rounded-full"
              >
                <span
                  className={`relative block h-2.5 rounded-full overflow-hidden transition-all duration-300 ${
                    isSelected
                      ? 'w-9 bg-white/40 shadow-sm'
                      : 'w-2.5 bg-white/85 hover:bg-white shadow-sm'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      key={`progress-${currentSlide.id}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.3 : 1 }}
                      transition={{ duration: paused ? 0.2 : 6.5, ease: 'linear' }}
                      className="absolute inset-0 bg-[#C87943] origin-left rounded-full"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Subtle Scroll-Down Indicator */}
      <motion.button
        type="button"
        onClick={onExploreProducts}
        aria-label="Scroll to products"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.9 },
          y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden md:inline-flex items-center gap-1.5 absolute bottom-16 right-8 z-20 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-xs text-[#0F172B] text-xs font-semibold shadow-sm hover:bg-white transition-colors cursor-pointer"
      >
        <span>Scroll</span>
        <ChevronDown className="w-3.5 h-3.5 text-[#C87943]" aria-hidden="true" />
      </motion.button>

      {/* Sweeping Navy & Orange Decorative Bottom Wave Curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 z-10 w-full leading-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-14 sm:h-20 lg:h-[96px]"
        >
          {/* Upper Warm Orange Accent Ribbon */}
          <path
            d="M0 16 C 210 105, 580 56, 930 56 C 1160 56, 1320 74, 1440 94 L 1440 110 L 0 110 Z"
            fill="#C87943"
          />
          {/* Deep Navy Intersecting Wave */}
          <path
            d="M0 32 C 180 112, 460 72, 820 52 C 1090 36, 1300 68, 1440 104 L 1440 110 L 0 110 Z"
            fill="#0F172B"
          />
          {/* Clean Warm-White Transition Curve into About Section */}
          <path
            d="M0 78 C 280 118, 630 58, 990 66 C 1220 72, 1360 94, 1440 108 L 1440 110 L 0 110 Z"
            fill="#F8F4ED"
          />
        </svg>
      </div>
    </section>
  );
};
