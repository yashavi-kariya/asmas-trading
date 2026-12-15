import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Box,
  Check,
  FileText,
  MapPin,
  ShieldCheck,
  Thermometer,
  Truck,
} from 'lucide-react';
import { PageHeroBanner } from './PageHeroBanner.jsx';

const MARQUEE_ITEMS = [
  'SOHAR PORT HUB',
  'MUSCAT HQ',
  'DUQM TERMINAL',
  'SALALAH PORT',
  'JEBEL ALI · UAE',
  'DOHA · QATAR',
  'DAMMAM · KSA',
  'IATA / IMDG CERTIFIED',
  '24/7 TEMP-CONTROLLED STORAGE',
];

const SERVICE_BLOCKS = [
  {
    id: 'freight',
    num: '01',
    icon: Truck,
    badge: 'MULTIMODAL GCC NETWORK',
    title: 'Freight Services',
    description:
      'Comprehensive land, sea, and air freight transport across Oman, Qatar, Saudi Arabia, Kuwait, UAE, and Bahrain. Specialized handling for dangerous goods, hazardous samples, and temperature-controlled cargo.',
    bullets: [
      'Broad range of transport solutions',
      'Operating across all major GCC countries',
      'Stevedoring and tallying support',
    ],
    visualType: 'route',
  },
  {
    id: 'warehousing',
    num: '02',
    icon: Box,
    badge: 'CLIMATE-CONTROLLED BAYS',
    title: 'Warehousing Facilities',
    description:
      'Centralized warehousing and storage facilities strategically located near major GCC ports including Sohar, Duqm, Salalah, and Muscat. Climate-controlled options and secure sample storage.',
    bullets: [
      'Sohar central warehouse access',
      'Short-term and long-term lease terms',
      'Temperature-controlled storage options',
    ],
    visualType: 'warehouse',
  },
  {
    id: 'customs',
    num: '03',
    icon: FileText,
    badge: 'FAST-TRACK PORT CLEARANCE',
    title: 'Customs Clearance',
    description:
      'Fast-track customs clearance, import/export documentation compliance, and stevedoring services at all sea and airport entry points across the GCC region.',
    bullets: [
      'Fast clearance at all Oman sea & air ports',
      'IATA / IMDG hazardous cargo paperwork',
      '3rd-party export-import documentation',
    ],
    visualType: 'customs',
  },
];

function ServiceRunningVisual({ type, Icon }) {
  if (type === 'route') {
    return (
      <div className="relative h-full min-h-[250px] rounded-2xl bg-gradient-to-br from-[#061D30] via-[#0F172B] to-[#0F172B] text-white p-6 flex flex-col justify-between overflow-hidden">
        {/* Running SVG Route Track */}
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#E58E54]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Freight Corridor
          </span>
          <span className="font-mono text-white/70">AIR · SEA · LAND</span>
        </div>

        <div className="relative my-6">
          <svg viewBox="0 0 320 90" fill="none" className="w-full h-24 overflow-visible">
            <path
              d="M 18 65 Q 95 10, 165 48 T 302 25"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <motion.path
              d="M 18 65 Q 95 10, 165 48 T 302 25"
              stroke="#C87943"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="8 8"
              animate={{ strokeDashoffset: [0, -32] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
            {/* Nodes */}
            <circle cx="18" cy="65" r="6" fill="#E58E54" />
            <circle cx="165" cy="48" r="6" fill="#FFFFFF" />
            <circle cx="302" cy="25" r="6" fill="#E58E54" />
            <motion.circle
              cx="165"
              cy="48"
              r="11"
              stroke="#E58E54"
              strokeWidth="1.5"
              fill="none"
              animate={{ scale: [0.8, 1.8], opacity: [0.8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
              style={{ transformOrigin: '165px 48px' }}
            />
          </svg>
          <div className="flex justify-between text-[11px] font-semibold text-white/80 px-1">
            <span>Muscat HQ</span>
            <span>Sohar Hub</span>
            <span>GCC Ports</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/12 text-xs text-white/80">
          <span className="inline-flex items-center gap-2 font-semibold text-white">
            <Icon className="w-4 h-4 text-[#E58E54]" />
            ASMAS Logistics Division
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#C87943]/25 text-[#E58E54] font-semibold text-[11px]">
            Active
          </span>
        </div>
      </div>
    );
  }

  if (type === 'warehouse') {
    return (
      <div className="relative h-full min-h-[250px] rounded-2xl bg-gradient-to-br from-[#061D30] via-[#0F172B] to-[#0F172B] text-white p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#E58E54]">
          <span className="inline-flex items-center gap-1.5">
            <Thermometer className="w-3.5 h-3.5" />
            Climate Telemetry
          </span>
          <span className="font-mono text-emerald-300">18°C – 22°C</span>
        </div>

        {/* Animated Storage Bay Bars */}
        <div className="my-5 space-y-3">
          {[
            { label: 'Sohar Central Bay A (Temp-Controlled)', pct: '88%' },
            { label: 'Hazardous Sample Vault (UN Rated)', pct: '74%' },
            { label: 'Duqm & Salalah Staging Bays', pct: '92%' },
          ].map((bay, idx) => (
            <div key={bay.label}>
              <div className="flex justify-between text-[11px] text-white/85 mb-1">
                <span>{bay.label}</span>
                <span className="font-mono text-[#E58E54]">{bay.pct}</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: '15%' }}
                  animate={{ width: ['35%', bay.pct, '65%', bay.pct] }}
                  transition={{
                    duration: 5 + idx,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-[#C87943] to-[#E58E54]"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/12 text-xs text-white/80">
          <span className="inline-flex items-center gap-2 font-semibold text-white">
            <Icon className="w-4 h-4 text-[#E58E54]" />
            Sohar · Duqm · Salalah · Muscat
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/12 text-white font-semibold text-[11px]">
            24/7
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[250px] rounded-2xl bg-gradient-to-br from-[#061D30] via-[#0F172B] to-[#0F172B] text-white p-6 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#E58E54]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          Clearance Pipeline
        </span>
        <span className="font-mono text-white/75">IATA / IMDG</span>
      </div>

      {/* Running Clearance Steps */}
      <div className="relative my-6 grid grid-cols-3 gap-3 text-center">
        {['DG Docs', 'Port Audit', 'Cleared'].map((step, idx) => (
          <motion.div
            key={step}
            animate={{
              borderColor: [
                'rgba(255,255,255,0.12)',
                'rgba(229,142,84,0.85)',
                'rgba(255,255,255,0.12)',
              ],
              y: [0, -4, 0],
            }}
            transition={{
              duration: 3,
              delay: idx * 0.9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="rounded-xl bg-white/8 border px-2.5 py-4"
          >
            <div className="mx-auto w-7 h-7 rounded-full bg-[#C87943] text-white text-xs font-bold flex items-center justify-center mb-2">
              {idx + 1}
            </div>
            <span className="text-xs font-semibold text-white">{step}</span>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-white/12 text-xs text-white/80">
        <span className="inline-flex items-center gap-2 font-semibold text-white">
          <Icon className="w-4 h-4 text-[#E58E54]" />
          All GCC Sea &amp; Air Ports
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 font-semibold text-[11px]">
          Fast-Track
        </span>
      </div>
    </div>
  );
}

export const ServicesPage = ({ onNavigateHome, onRequestServiceQuote }) => {
  const [selectedCardId, setSelectedCardId] = useState(null);

  return (
    <div className="flex-1 bg-[#F8F4ED]">
      <PageHeroBanner
        titlePrimary="LOGISTICS &"
        titleHighlight="TRANSPORTATION"
        breadcrumbLabel="LOGISTICS SERVICES"
        onNavigateHome={onNavigateHome}
      />

      {/* 2. Continuous Running GCC Corridor Marquee */}
      <div className="bg-[#061D30] border-y border-white/10 py-3 overflow-hidden select-none">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.16em] uppercase text-white/85"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E58E54]" aria-hidden="true" />
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C87943]" aria-hidden="true" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* 3. Modern Interactive Service Cards with Running Animations */}
      <section className="relative bg-gradient-to-b from-[#F8F4ED] via-[#F4ECE1] to-[#E7EEF4] py-14 sm:py-20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICE_BLOCKS.map((block, index) => {
            const Icon = block.icon;
            const isActive = selectedCardId === block.id;
            return (
              <motion.article
                key={block.id}
                onClick={() => setSelectedCardId(block.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group card-border-shell cursor-pointer ${
                  isActive
                    ? 'is-active'
                    : 'shadow-[0_16px_40px_rgba(25,59,83,0.08)]'
                }`}
              >
                <div className="relative z-10 bg-white/95 backdrop-blur-sm rounded-[14px] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Running Visual Panel */}
                  <div
                    className={`lg:col-span-5 ${
                      index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ServiceRunningVisual type={block.visualType} Icon={Icon} />
                  </div>

                  {/* Content Panel (Exact Same Content with Staggered Text Animations) */}
                  <div
                    className={`lg:col-span-7 ${
                      index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: 0.08 }}
                      className="flex items-center gap-3"
                    >
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-[#F8F4ED] border border-[#C87943]/30 text-[#C87943]">
                        {block.num}
                      </span>
                      <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#294F6B]">
                        {block.badge}
                      </span>
                    </motion.div>

                    <motion.h2
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172B]"
                    >
                      {block.title}
                    </motion.h2>

                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-3 w-14 h-[3px] rounded-full bg-gradient-to-r from-[#C87943] to-[#0F172B] origin-left"
                    />

                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.48, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-[#0F172B]/85"
                    >
                      {block.description}
                    </motion.p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {block.bullets.map((bullet, bIdx) => (
                        <motion.li
                          key={bullet}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.38,
                            delay: 0.28 + bIdx * 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0F172B]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#F8F4ED] border border-[#C87943]/30 text-[#C87943] inline-flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span>{bullet}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.42, delay: 0.44 }}
                      className="mt-7"
                    >
                      <motion.button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCardId(block.id);
                          onRequestServiceQuote(block.title);
                        }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer group/btn"
                      >
                        <span>Inquire About {block.title}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
