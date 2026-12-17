import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Globe } from 'lucide-react';
import { ASSET_IMAGES } from '../data/catalog.js';
import { SafeImage } from './SafeImage.jsx';
import { WorldMapSvg } from './WorldMapSvg.jsx';

/**
 * Shared cinematic deep-navy hero banner for inner pages (About, Products, Services, Contact).
 */
export const PageHeroBanner = ({
  titlePrimary,
  titleHighlight,
  breadcrumbLabel,
  onNavigateHome,
  topBadge = null,
}) => {
  return (
    <section
      aria-label={`${titlePrimary} ${titleHighlight}`}
      className="relative w-full min-h-[290px] sm:min-h-[340px] lg:min-h-[395px] flex items-center justify-center bg-gradient-to-r from-[#061D30] via-[#092942] to-[#0C3552] text-white overflow-hidden"
    >
      {/* Right-Side Golden Hour Container Ship Photography Blended Into Navy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[72%] lg:w-[62%] z-0"
      >
        <SafeImage
          src={ASSET_IMAGES.heroShip}
          alt="Container cargo ship at commercial seaport during golden hour"
          loading="eager"
          className="w-full h-full object-cover object-[70%_62%] sm:object-[75%_58%] opacity-75 md:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061D30] via-[#061D30]/82 md:via-[#061D30]/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061D30]/65 via-transparent to-[#061D30]/75" />
      </div>

      {/* Subtle Dotted World Map & Glowing Global Shipping Route Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-end overflow-hidden"
      >
        <div className="relative w-[560px] sm:w-[680px] lg:w-[760px] -mr-8 sm:mr-6 -mt-6 opacity-55">
          <WorldMapSvg dotColor="#9CC2E0" opacity={0.22} className="w-full h-auto" />

          <svg
            viewBox="0 0 560 270"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full"
          >
            <defs>
              <radialGradient id="pageHeroHubGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="40%" stopColor="#E5A46D" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#E5A46D" stopOpacity="0" />
              </radialGradient>
            </defs>

            <path d="M 358 118 Q 255 58 142 98" stroke="#D8E8F5" strokeOpacity="0.32" strokeWidth="1.2" />
            <path d="M 358 118 Q 410 72 478 104" stroke="#E5A46D" strokeOpacity="0.45" strokeWidth="1.2" />
            <path d="M 358 118 Q 430 140 486 198" stroke="#D8E8F5" strokeOpacity="0.3" strokeWidth="1.2" />
            <path d="M 358 118 Q 315 162 288 188" stroke="#E5A46D" strokeOpacity="0.4" strokeWidth="1.2" />
            <path d="M 358 118 Q 290 68 268 58" stroke="#D8E8F5" strokeOpacity="0.35" strokeWidth="1.2" />

            {[
              { cx: 358, cy: 118, r: 16 },
              { cx: 142, cy: 98, r: 9 },
              { cx: 268, cy: 58, r: 9 },
              { cx: 478, cy: 104, r: 10 },
              { cx: 486, cy: 198, r: 9 },
              { cx: 288, cy: 188, r: 8 },
            ].map((pt, i) => (
              <g key={i}>
                <circle cx={pt.cx} cy={pt.cy} r={pt.r} fill="url(#pageHeroHubGlow)" />
                <circle cx={pt.cx} cy={pt.cy} r={i === 0 ? 3.2 : 2} fill="#FFF7EE" />
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Subtle Top-Left Micro-Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:grid grid-cols-6 gap-2.5 absolute top-6 left-10 z-[2] opacity-25"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="w-1 h-1 rounded-full bg-white/80" />
        ))}
      </div>

      {/* Elegant Sweeping Copper, Navy & Cream Left-to-Bottom Decorative Curves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 400"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 w-full h-full z-[2]"
      >
        <defs>
          <linearGradient id="pageHeroCopperCurve" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D79A63" />
            <stop offset="50%" stopColor="#B87643" />
            <stop offset="100%" stopColor="#7A4C2C" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          d="M 0 0 L 22 0 C 78 215, 320 338, 960 400 L 0 400 Z"
          fill="url(#pageHeroCopperCurve)"
        />
        <path
          d="M 0 0 L 4 0 C 52 240, 290 354, 920 400 L 0 400 Z"
          fill="#0D2840"
          opacity="0.9"
        />
        <path
          d="M 0 315 C 195 362, 480 385, 890 400 L 0 400 Z"
          fill="#F8F4ED"
        />
      </svg>

      {/* Centered Main Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 text-center">
        {topBadge}

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold tracking-[0.03em] uppercase leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
        >
          <span className="text-white">{titlePrimary} </span>
          <span className="bg-gradient-to-r from-[#EBB17A] via-[#D88E54] to-[#C87943] bg-clip-text text-transparent">
            {titleHighlight}
          </span>
        </motion.h1>

        {/* Thin Decorative Divider with Small Globe Icon */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.85 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 sm:mt-5 flex items-center justify-center gap-3.5 max-w-xs sm:max-w-sm mx-auto"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5A46D]/60" />
          <Globe className="w-5 h-5 text-[#D88E54] shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E5A46D]/60" />
        </motion.div>

        {/* Breadcrumb Navigation */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className="text-white/90 hover:text-[#EBB17A] transition-colors cursor-pointer"
          >
            HOME
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-white/60" aria-hidden="true" />
          <span className="text-[#E5A46D]">{breadcrumbLabel}</span>
        </motion.nav>
      </div>
    </section>
  );
};
