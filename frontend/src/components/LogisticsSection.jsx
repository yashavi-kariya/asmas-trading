import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import logisticsWarehouseImg from '../assets/images/logistics-warehouse.jpg';
import logisticsTruckFrontImg from '../assets/images/logistics-truck-front.jpg';
import logisticsPortShipImg from '../assets/images/logistics-port-ship.jpg';
import logisticsPortAerialImg from '../assets/images/logistics-port-aerial.jpg';
import logisticsTruckHighwayImg from '../assets/images/logistics-truck-highway.jpg';
import { SafeImage } from './SafeImage.jsx';

const SERVICE_ITEMS = [
  {
    id: 'freight',
    title: 'FREIGHT SERVICES',
    hexLabel: 'FREIGHT',
    summary:
      'Comprehensive land, sea, and air freight transport across Oman and all major GCC countries with dangerous goods handling.',
  },
  {
    id: 'warehousing',
    title: 'WAREHOUSING FACILITIES',
    hexLabel: 'WAREHOUSING',
    summary:
      'Centralized climate-controlled and secure sample storage near Sohar, Duqm, Salalah, and Muscat ports.',
  },
  {
    id: 'customs',
    title: 'CUSTOMS CLEARANCE',
    hexLabel: 'CUSTOMS CLEARANCE',
    summary:
      'Fast-track import/export documentation, IATA/IMDG hazardous compliance, and stevedoring across GCC entry points.',
  },
];

export const LogisticsSection = ({ onViewAllServices, onLearnMore }) => {
  const [activeId, setActiveId] = useState('freight');
  const activeService = SERVICE_ITEMS.find((s) => s.id === activeId) ?? SERVICE_ITEMS[0];

  return (
    <section
      id="logistics"
      aria-labelledby="logistics-heading"
      className="relative bg-gradient-to-br from-[#061D30] via-[#0F172B] to-[#061D30] text-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Ambient Radial Theme Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], x: [0, -16, 0], y: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#C87943]/16 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.14, 1], x: [0, 14, 0], y: [0, -12, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#294F6B]/45 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching second reference */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center pb-8 border-b border-[#C87943]/35"
        >
          <h2
            id="logistics-heading"
            className="font-display text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-tight text-white uppercase"
          >
            LOGISTICS &amp;{' '}
            <span className="text-[#E58E54]">TRANSPORTATION</span>
          </h2>
          <p className="mt-2 text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#E58E54]/90">
            GLOBAL HYDROCARBON FREIGHT | SECURE WAREHOUSING | OMAN CUSTOMS CLEARANCE
          </p>
        </motion.div>

        {/* Three-Column Layout: 5-Photo Bento Grid | ASMAS Hexagon Cluster | Service List + CTA */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left: 5-Image Logistics Bento Collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 grid grid-cols-6 gap-3"
          >
            {/* Top Row: Wide Warehouse/Freight + Truck */}
            <div className="col-span-4 h-36 sm:h-40 rounded-xl overflow-hidden border border-white/15 shadow-lg group">
              <SafeImage
                src={logisticsWarehouseImg}
                alt="Central warehouse and inventory fulfillment facility"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
              />
            </div>
            <div className="col-span-2 h-36 sm:h-40 rounded-xl overflow-hidden border border-white/15 shadow-lg group">
              <SafeImage
                src={logisticsTruckFrontImg}
                alt="Heavy commercial freight truck transport"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
              />
            </div>

            {/* Bottom Row: 3 Port / Container / Freight Cards */}
            <div className="col-span-2 h-28 sm:h-32 rounded-xl overflow-hidden border border-white/15 shadow-lg group">
              <SafeImage
                src={logisticsPortShipImg}
                alt="Commercial container ship at port terminal"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
              />
            </div>
            <div className="col-span-2 h-28 sm:h-32 rounded-xl overflow-hidden border border-white/15 shadow-lg group">
              <SafeImage
                src={logisticsPortAerialImg}
                alt="GCC maritime port cranes and container yard"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
              />
            </div>
            <div className="col-span-2 h-28 sm:h-32 rounded-xl overflow-hidden border border-white/15 shadow-lg group">
              <SafeImage
                src={logisticsTruckHighwayImg}
                alt="Cross-border GCC road freight corridor"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
              />
            </div>
          </motion.div>

          {/* Center: Animated ASMAS Hexagon Cluster */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 flex flex-col items-center justify-center py-2 select-none"
          >
            {/* Top White Hexagon: ASMAS Logo */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-28 h-28 bg-[#F8F4ED] shadow-[0_14px_32px_rgba(0,0,0,0.35)] flex items-center justify-center p-3"
              style={{
                clipPath: 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
              }}
            >
              <img
                src="/assets/images/asmas-logo.png"
                onError={(e) => {
                  e.currentTarget.src = '/src/assets/images/asmas-logo.png';
                }}
                alt="ASMAS"
                className="w-16 h-auto object-contain"
              />
            </motion.div>

            {/* Middle Row: FREIGHT & WAREHOUSING Hexagons */}
            <div className="-mt-4 flex items-center justify-center gap-2">
              <motion.button
                type="button"
                onClick={() => setActiveId('freight')}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                className={`w-26 h-26 flex items-center justify-center text-center p-2 cursor-pointer transition-all ${
                  activeId === 'freight'
                    ? 'bg-[#294F6B] ring-2 ring-[#E58E54]'
                    : 'bg-[#0F172B] hover:bg-[#294F6B]'
                }`}
                style={{
                  clipPath: 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
                }}
              >
                <span className="font-display text-[11px] font-extrabold tracking-wider text-white">
                  FREIGHT
                </span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setActiveId('warehousing')}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                className={`w-26 h-26 flex items-center justify-center text-center p-2 cursor-pointer transition-all ${
                  activeId === 'warehousing'
                    ? 'bg-[#C87943] shadow-lg'
                    : 'bg-[#C87943]/85 hover:bg-[#C87943]'
                }`}
                style={{
                  clipPath: 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
                }}
              >
                <span className="font-display text-[10px] font-extrabold tracking-wider text-white leading-tight">
                  WARE-
                  <br />
                  HOUSING
                </span>
              </motion.button>
            </div>

            {/* Bottom Hexagon: CUSTOMS CLEARANCE */}
            <motion.button
              type="button"
              onClick={() => setActiveId('customs')}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.96 }}
              className={`-mt-4 w-24 h-24 flex items-center justify-center text-center p-2 cursor-pointer transition-all ${
                activeId === 'customs'
                  ? 'bg-[#1B3A54] text-[#E58E54]'
                  : 'bg-[#041320] hover:bg-[#0F172B] text-white'
              }`}
              style={{
                clipPath: 'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
              }}
            >
              <span className="font-display text-[9.5px] font-extrabold tracking-wider leading-tight">
                CUSTOMS
                <br />
                CLEARANCE
              </span>
            </motion.button>
          </motion.div>

          {/* Right: Interactive Service Links + View All Services CTA */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:pl-6 lg:border-l lg:border-white/12"
          >
            <div className="divide-y divide-white/12">
              {SERVICE_ITEMS.map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className="w-full text-left py-4 group cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-sm sm:text-[15px] font-extrabold tracking-wide transition-colors ${
                          isSelected
                            ? 'text-[#E58E54]'
                            : 'text-white/90 group-hover:text-[#E58E54]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected
                            ? 'text-[#E58E54] translate-x-1'
                            : 'text-white/40 group-hover:text-[#E58E54] group-hover:translate-x-1'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="mt-2 text-xs leading-relaxed text-white/75 overflow-hidden"
                        >
                          {item.summary}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <motion.button
                type="button"
                onClick={onViewAllServices || onLearnMore}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#C87943] hover:bg-[#D6874E] text-white text-xs sm:text-sm font-bold tracking-wide uppercase shadow-[0_8px_22px_rgba(200,121,67,0.34)] transition-colors cursor-pointer group"
              >
                <span>VIEW ALL SERVICES</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
