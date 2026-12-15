import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';

export const ContactCtaBanner = ({ onOpenContact }) => {
  return (
    <section
      id="contact-cta"
      aria-labelledby="contact-cta-heading"
      className="relative bg-[#0F172B] overflow-hidden"
    >
      {/* Top Sweeping Copper & Navy Decorative Curves */}
      <div aria-hidden="true" className="w-full leading-none -mb-px">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 lg:h-[64px]"
        >
          <path
            d="M0 10 C 170 62, 420 56, 760 40 C 1060 26, 1290 22, 1440 44 L 1440 72 L 0 72 Z"
            fill="#294F6B"
          />
          <path
            d="M0 24 C 240 72, 560 48, 920 34 C 1170 24, 1340 34, 1440 52 L 1440 72 L 0 72 Z"
            fill="#E58E54"
          />
          <path
            d="M0 36 C 320 68, 690 42, 1080 34 C 1270 30, 1370 42, 1440 58 L 1440 72 L 0 72 Z"
            fill="#C87943"
          />
        </svg>
      </div>

      {/* Main Rich Copper-Orange Gradient Banner */}
      <div className="relative bg-gradient-to-r from-[#B45A24] via-[#C87943] to-[#D47A42] overflow-hidden">
        {/* Subtle Diagonal Light Shimmer Sweep */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-120%', '220%'] }}
          transition={{ duration: 6.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/14 to-transparent -skew-x-12"
        />

        {/* Subtle Floating Accent Glows */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 14, 0], y: [0, -6, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-12 -top-10 w-80 h-80 rounded-full bg-white/15 blur-2xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -10, 0], y: [0, 8, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-1/4 -bottom-16 w-64 h-64 rounded-full bg-[#0F172B]/25 blur-2xl"
        />

        {/* Right Diagonal Navy Accent Sweep */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 180"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none hidden md:block absolute right-0 top-0 h-full w-[42%]"
        >
          <path
            d="M110 180 C 230 95, 390 42, 600 18 L 600 180 Z"
            fill="#0F172B"
            opacity="0.18"
          />
          <path
            d="M220 180 C 330 112, 460 70, 600 56 L 600 180 Z"
            fill="#061D30"
            opacity="0.28"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Left: Floating Envelope Icon + Strong Heading */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start sm:items-center gap-4 sm:gap-5"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ rotate: -6, scale: 1.08 }}
                className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl bg-white/18 border border-white/30 text-white flex items-center justify-center shrink-0 shadow-sm"
              >
                <Mail className="w-7 h-7" aria-hidden="true" />
              </motion.div>

              <div>
                <h2
                  id="contact-cta-heading"
                  className="font-display text-2xl sm:text-[28px] font-extrabold text-white tracking-tight leading-snug"
                >
                  Get in Touch for Your Requirements
                </h2>
                <p className="mt-1 text-sm sm:text-base text-white/90">
                  We are here to help you with the best sampling &amp; GCC logistics solutions.
                </p>
              </div>
            </motion.div>

            {/* Right: High-Contrast Deep Navy Contact Button */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0"
            >
              <motion.button
                type="button"
                onClick={onOpenContact}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0F172B] hover:bg-[#061D30] text-white text-sm sm:text-[15px] font-bold shadow-[0_12px_28px_rgba(17,42,60,0.35)] transition-colors cursor-pointer group whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#C87943] focus-visible:ring-white"
              >
                <span>Contact Us</span>
                <ArrowRight
                  className="w-4 h-4 text-[#E58E54] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clean Transition into Midnight Navy Footer */}
      <div className="h-px bg-white/15" />
    </section>
  );
};
