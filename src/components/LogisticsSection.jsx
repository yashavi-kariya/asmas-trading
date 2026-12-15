import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { ASSET_IMAGES, LOGISTICS_SERVICES } from '../data/catalog.js';
import { SafeImage } from './SafeImage.jsx';
import { WorldMapSvg } from './WorldMapSvg.jsx';

export const LogisticsSection = ({ onLearnMore, onRequestService }) => {
  const [activeServiceId, setActiveServiceId] = useState(LOGISTICS_SERVICES[0].id);
  const activeService =
    LOGISTICS_SERVICES.find((s) => s.id === activeServiceId) ?? LOGISTICS_SERVICES[0];

  return (
    <section
      id="logistics"
      aria-labelledby="logistics-heading"
      className="relative bg-gradient-to-br from-[#061D30] via-[#0F172B] to-[#0F172B] text-white pt-16 pb-20 sm:pt-20 sm:pb-24 lg:py-24 overflow-hidden"
    >
      {/* Ambient Radial Theme Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], x: [0, -16, 0], y: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#C87943]/18 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.14, 1], x: [0, 14, 0], y: [0, -12, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#294F6B]/60 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-3 text-sm font-semibold text-[#E58E54]">
            <span className="w-7 h-[2px] bg-[#E58E54] rounded-full" aria-hidden="true" />
            <span>Our Services</span>
            <span className="w-7 h-[2px] bg-[#E58E54] rounded-full" aria-hidden="true" />
          </div>
          <h2
            id="logistics-heading"
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-white uppercase"
          >
            Logistics, Sohar Warehousing &amp; Customs
          </h2>
        </motion.div>

        {/* Frosted-Glass Interactive Service Selector Tabs */}
        <div
          role="tablist"
          aria-label="ASMAS Logistics and Supply Chain Services"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {LOGISTICS_SERVICES.map((service) => {
            const isActive = service.id === activeServiceId;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveServiceId(service.id)}
                className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'bg-white/10 backdrop-blur-md text-white/85 hover:text-white border border-white/15'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeLogisticsTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C87943] shadow-[0_6px_18px_rgba(196,106,50,0.35)]"
                  />
                )}
                <span className="relative z-10">{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Three-Part Balanced Logistics Showcase */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left: Dual Rounded Freight & Maritime Photographs */}
          <div className="lg:col-span-5 grid grid-cols-12 gap-3.5 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-7 rounded-2xl overflow-hidden shadow-[0_16px_38px_rgba(0,0,0,0.28)] border border-white/20 group h-52 sm:h-60 lg:h-[242px]"
            >
              <SafeImage
                src={ASSET_IMAGES.logisticsFreight}
                alt="Intermodal container freight semi-truck and cargo freighter jet"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-106"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.62, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-5 rounded-2xl overflow-hidden shadow-[0_16px_38px_rgba(0,0,0,0.28)] border border-white/20 group h-52 sm:h-60 lg:h-[242px]"
            >
              <SafeImage
                src={ASSET_IMAGES.heroShip}
                alt="International maritime container terminal cranes and vessel"
                loading="lazy"
                className="w-full h-full object-cover object-[76%_center] transition-transform duration-500 ease-out group-hover:scale-106"
              />
            </motion.div>
          </div>

          {/* Center: Dynamic Service Summary, Checkmarked Benefits & CTAs */}
          <div className="lg:col-span-3 min-h-[250px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#E58E54]">
                  {activeService.tagline}
                </span>
                <p className="mt-1.5 text-[15px] leading-relaxed font-medium text-white/90">
                  {activeService.description}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {activeService.bullets.map((benefit, idx) => (
                    <motion.li
                      key={benefit}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center gap-2.5 text-sm font-semibold text-white/95"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#C87943] text-white inline-flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{benefit}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    onClick={onRequestService || onLearnMore}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C87943] hover:bg-[#D6783D] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(196,106,50,0.35)] transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172B] focus-visible:ring-[#E58E54]"
                  >
                    <span>Book Service</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </motion.button>

                  <button
                    type="button"
                    onClick={onLearnMore}
                    className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Animated GCC & Global Shipping Route World Map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex items-center justify-center rounded-2xl bg-white/5 backdrop-blur-xs border border-white/10 p-4"
          >
            <WorldMapSvg
              showRoutes={true}
              dotColor="#F8F4ED"
              opacity={0.28}
              className="w-full max-w-[440px] h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
