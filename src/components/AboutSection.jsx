import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Gem, Globe, Handshake } from 'lucide-react';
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
export const AboutSection = ({ onLearnMore }) => {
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

          {/* Right Column: Framed ISO Certificate Visual & Decorative World Map */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[340px] sm:min-h-[400px]">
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
              className="pointer-events-none hidden sm:grid grid-cols-5 gap-2.5 absolute left-10 bottom-8 opacity-50"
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

            {/* Framed Angled ISO Certificate Card with Gentle Float */}
            <motion.div
              initial={{ opacity: 0, x: 42, rotate: 0 }}
              whileInView={{ opacity: 1, x: 0, rotate: -4.5 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ rotate: -2, scale: 1.03 }}
              className="relative z-10 w-[268px] sm:w-[306px]"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-gradient-to-br from-[#C87943] to-[#984D1F] p-3 rounded-xl shadow-[0_28px_60px_rgba(0,0,0,0.38)]"
              >
                <div className="bg-[#FDFBF7] border-2 border-[#0F172B]/20 rounded-md px-6 py-7 relative overflow-hidden">
                  {/* Inner fine double border */}
                  <div className="absolute inset-2 border border-[#0F172B]/15 pointer-events-none" />

                  <div className="relative text-center">
                    <div className="font-display text-3xl sm:text-[34px] font-extrabold tracking-[0.12em] text-[#0F172B]">
                      ISO
                    </div>
                    <div className="mt-0.5 text-[11px] font-bold tracking-[0.26em] text-[#294F6B] uppercase">
                      Certificate
                    </div>

                    <div className="mx-auto my-4 w-16 h-[2px] bg-[#C87943]" />

                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F172B]/75">
                      Quality Management System
                    </p>
                    <p className="mt-1.5 font-mono text-xs font-semibold text-[#0F172B] tabular-nums">
                      ISO 9001:2015 &amp; UN Supply Compliance
                    </p>

                    {/* Authentic clean certificate rule lines */}
                    <div className="mt-5 space-y-2.5 px-4">
                      <div className="h-1.5 bg-[#0F172B]/14 rounded-full w-full" />
                      <div className="h-1.5 bg-[#0F172B]/10 rounded-full w-5/6 mx-auto" />
                      <div className="h-1.5 bg-[#0F172B]/10 rounded-full w-4/6 mx-auto" />
                    </div>

                    {/* Signature & Gold Foil Seal Row */}
                    <div className="mt-7 pt-3 flex items-end justify-between px-1">
                      <div className="text-left">
                        <svg
                          width="68"
                          height="20"
                          viewBox="0 0 80 24"
                          fill="none"
                          aria-hidden="true"
                          className="text-[#0F172B]/75"
                        >
                          <path
                            d="M4 18 C 14 4, 22 20, 32 10 C 40 4, 44 18, 56 12 C 64 9, 70 15, 76 11"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="mt-1 w-20 h-px bg-[#0F172B]/30" />
                        <span className="block mt-1 text-[9px] font-semibold uppercase tracking-wider text-[#294F6B]">
                          Authorized Signatory
                        </span>
                      </div>

                      {/* Gold Embossed Ribbon Seal */}
                      <motion.div
                        animate={{ scale: [1, 1.07, 1] }}
                        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative flex flex-col items-center"
                      >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E2A95B] via-[#C87943] to-[#984D1F] p-1 shadow-md flex items-center justify-center">
                          <div className="w-full h-full rounded-full border border-white/60 flex items-center justify-center">
                            <span className="font-display text-[9px] font-extrabold text-white tracking-wider">
                              ISO
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-1 -mt-1.5">
                          <span className="w-2.5 h-5 bg-[#0F172B] -rotate-12 rounded-b-xs" />
                          <span className="w-2.5 h-5 bg-[#0F172B] rotate-12 rounded-b-xs" />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
