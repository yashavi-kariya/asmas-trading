import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Gem,
  Globe,
  Handshake,
  Maximize2,
  X,
} from 'lucide-react';
import { SafeImage } from './SafeImage.jsx';
import { WorldMapSvg } from './WorldMapSvg.jsx';

const ADVANTAGES = [
  {
    icon: Handshake,
    title: 'GCC Refineries',
    subtitle: '& Terminals',
  },
  {
    icon: Gem,
    title: 'IATA & UN',
    subtitle: 'Certified',
  },
  {
    icon: Globe,
    title: 'Sohar Hub',
    subtitle: 'Warehousing',
  },
];

const CERTIFICATES = [
  {
    id: 'bv-oman',
    title: 'Bureau Veritas — Oman',
    shortLabel: 'BV Oman',
    src: '/src/assets/certificate/cert-bv-oman.jpg',
  },
  {
    id: 'bv-kuwait',
    title: 'Bureau Veritas — Kuwait',
    shortLabel: 'BV Kuwait',
    src: '/src/assets/certificate/cert-bv-kuwait.jpg',
  },
  {
    id: 'bv-saudi',
    title: 'Bureau Veritas — Saudi Arabia',
    shortLabel: 'BV Saudi',
    src: '/src/assets/certificate/cert-bv-saudi.jpg',
  },
  {
    id: 'its-oman',
    title: 'ITS Testing — Oman',
    shortLabel: 'ITS Oman',
    src: '/src/assets/certificate/cert-its-oman.jpg',
  },
  {
    id: 'its-saudi',
    title: 'ITS Testing — Saudi Arabia',
    shortLabel: 'ITS Saudi',
    src: '/src/assets/certificate/cert-its-saudi.jpg',
  },
  {
    id: 'saybolt-kuwait',
    title: 'Saybolt — Kuwait',
    shortLabel: 'Saybolt KW',
    src: '/src/assets/certificate/cert-saybolt-kuwait.jpg',
  },
  {
    id: 'sgs-oman',
    title: 'SGS — Sultanate of Oman',
    shortLabel: 'SGS Oman',
    src: '/src/assets/certificate/cert-sgs-oman.jpg',
  },
];

export const AboutSection = ({ onLearnMore }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  const activeCert = CERTIFICATES[activeIndex] ?? CERTIFICATES[0];

  useEffect(() => {
    if (paused || lightboxOpen) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CERTIFICATES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % CERTIFICATES.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length);
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % CERTIFICATES.length);
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-gradient-to-br from-[#061D30] via-[#0F172B] to-[#0F172B] text-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Ambient Radial Theme Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], x: [0, 18, 0], y: [0, 12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#C87943]/20 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], x: [0, -16, 0], y: [0, -12, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-[#294F6B]/55 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Company Profile & Three Core Advantages */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            {/* Section Kicker */}
            <div className="inline-flex items-center gap-3 text-sm font-semibold text-[#E58E54]">
              <span className="w-7 h-[2px] bg-[#E58E54] rounded-full" aria-hidden="true" />
              <span>About ASMAS</span>
              <span className="w-7 h-[2px] bg-[#E58E54] rounded-full" aria-hidden="true" />
            </div>

            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-tight text-balance"
            >
              ASMAS Trading LLC
            </h2>

            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-white/82 max-w-xl">
              Aman Sampling Material and Supplies Trading LLC is a recognized
              independent supplier of hydrocarbon and chemical sampling products,
              safety gear, and logistics solutions—headquartered in Muscat, Oman
              and serving refineries, terminals, and inspection agencies across
              the GCC.
            </p>

            <div className="mt-7">
              <motion.button
                type="button"
                onClick={onLearnMore}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#C87943] hover:bg-[#D6783D] text-white text-sm font-semibold shadow-[0_10px_26px_rgba(196,106,50,0.35)] transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172B] focus-visible:ring-[#E58E54]"
              >
                <span>Learn More</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </div>

            {/* Three Frosted-Glass Business Advantages */}
            <div className="mt-10 pt-8 border-t border-white/14 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg">
              {ADVANTAGES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.15 + idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col items-center text-center px-3 py-4 rounded-2xl bg-white/8 backdrop-blur-md border border-white/12 hover:border-[#E58E54]/45 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white/12 text-[#E58E54] group-hover:bg-[#C87943] group-hover:text-white flex items-center justify-center transition-colors duration-200">
                      <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <span className="mt-3 font-display text-xs sm:text-sm font-bold text-white leading-tight">
                      {item.title}
                      <br />
                      {item.subtitle}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Interactive Real Certificates Showcase */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[380px] sm:min-h-[430px]"
          >
            {/* Subtle Dotted World Map Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-[120%] max-w-[540px]"
            >
              <WorldMapSvg dotColor="#F8F4ED" opacity={0.14} />
            </div>

            {/* Floating Warm Copper Crescent Shape */}
            <motion.svg
              aria-hidden="true"
              animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              viewBox="0 0 180 220"
              fill="none"
              className="pointer-events-none absolute left-2 sm:left-8 top-4 w-32 sm:w-44 text-[#E58E54]/28"
            >
              <path
                d="M115 12C54 22 14 78 24 139C31 180 61 208 102 214C66 196 48 158 54 114C60 66 86 32 115 12Z"
                fill="currentColor"
              />
            </motion.svg>

            {/* Decorative Subtle Dot Matrix */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:grid grid-cols-5 gap-2.5 absolute left-10 bottom-14 opacity-50"
            >
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.span
                  key={i}
                  animate={{ opacity: [0.35, 0.95, 0.35], scale: [1, 1.25, 1] }}
                  transition={{
                    duration: 3.2,
                    delay: (i % 5) * 0.25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-1.5 h-1.5 rounded-full bg-[#E58E54]"
                />
              ))}
            </div>

            {/* Framed Angled Certificate Deck (Click to Open Lightbox) */}
            <motion.div
              initial={{ opacity: 0, x: 42, rotate: 0 }}
              whileInView={{ opacity: 1, x: 0, rotate: -3.5 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              className="relative z-10 w-[268px] sm:w-[310px]"
            >
              {/* Animated Stacked Backing Cards */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: paused ? 5 : [3, 4.8, 3], x: paused ? 10 : [6, 9, 6] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-xl bg-[#C87943]/35 border border-[#E58E54]/40 translate-y-2 pointer-events-none"
              />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: paused ? -6 : [-4, -5.5, -4], x: paused ? -10 : [-6, -9, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-xl bg-[#294F6B]/50 border border-white/15 translate-y-1 pointer-events-none"
              />

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxOpen(true);
                  }
                }}
                aria-label={`Open ${activeCert.title} certificate`}
                className="relative group bg-gradient-to-br from-[#C87943] to-[#984D1F] p-2.5 rounded-xl shadow-[0_28px_60px_rgba(0,0,0,0.42)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E58E54]"
              >
                <div className="relative bg-white rounded-lg overflow-hidden aspect-[3/4]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCert.id}
                      initial={{ opacity: 0, x: 18, scale: 1.03 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -18, scale: 0.98 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full"
                    >
                      <SafeImage
                        src={activeCert.src}
                        alt={activeCert.title}
                        loading="eager"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Auto-Cycle Progress Bar at Top */}
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-[#061D30]/15 z-10">
                    <motion.div
                      key={`cert-progress-${activeCert.id}-${paused}-${lightboxOpen}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused || lightboxOpen ? 0.25 : 1 }}
                      transition={{ duration: paused || lightboxOpen ? 0.2 : 4.5, ease: 'linear' }}
                      className="h-full bg-[#C87943] origin-left"
                    />
                  </div>

                  {/* Subtle Hover Light Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  {/* Hover & Bottom Caption Overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061D30]/92 via-[#061D30]/65 to-transparent p-3.5 pt-8 flex items-end justify-between gap-2">
                    <div className="text-left">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E58E54]">
                        {activeIndex + 1} / {CERTIFICATES.length} · Click to Open
                      </span>
                      <span className="block text-xs font-bold text-white leading-tight">
                        {activeCert.title}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs text-white group-hover:bg-[#C87943] flex items-center justify-center shrink-0 transition-colors">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Left/Right Quick Arrows on Card */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous certificate"
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#061D30]/90 hover:bg-[#C87943] text-white border border-white/20 flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next certificate"
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#061D30]/90 hover:bg-[#C87943] text-white border border-white/20 flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Clickable Certificate Selector Strip (All 7 Certificates) */}
            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-1.5 max-w-md">
              {CERTIFICATES.map((cert, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${isSelected
                      ? 'bg-[#C87943] text-white shadow-sm'
                      : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white border border-white/10'
                      }`}
                  >
                    {cert.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Interactive Certificate Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              className="absolute inset-0 bg-[#061D30]/88 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl bg-[#0F172B] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Modal Top Bar */}
              <div className="px-5 py-3.5 bg-[#061D30] border-b border-white/10 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E58E54]">
                    Certificate {activeIndex + 1} of {CERTIFICATES.length}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-white">
                    {activeCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeCert.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#C87943] text-white text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Open Original</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close certificate viewer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C87943] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Full Certificate Image Stage */}
              <div className="relative flex-1 min-h-0 bg-[#081523] flex items-center justify-center p-4 sm:p-6 overflow-auto">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous certificate"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#061D30]/85 hover:bg-[#C87943] text-white border border-white/20 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeCert.id}
                    src={activeCert.src}
                    alt={activeCert.title}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22 }}
                    className="max-h-[62vh] w-auto object-contain rounded-lg shadow-2xl bg-white"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next certificate"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#061D30]/85 hover:bg-[#C87943] text-white border border-white/20 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Bottom Thumbnail Strip */}
              <div className="px-4 py-3 bg-[#061D30] border-t border-white/10 flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto">
                {CERTIFICATES.map((cert, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative shrink-0 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${isCurrent
                        ? 'border-[#C87943] scale-105 shadow-md'
                        : 'border-white/15 opacity-65 hover:opacity-100'
                        }`}
                      title={cert.title}
                    >
                      <img
                        src={cert.src}
                        alt={cert.shortLabel}
                        className="w-12 h-16 object-cover bg-white"
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
