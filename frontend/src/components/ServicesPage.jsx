import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  Plane,
  ShieldCheck,
  Ship,
  Truck,
  Warehouse,
} from 'lucide-react';
import serviceFreightImg from '../assets/images/service-freight.png';
import serviceWarehousingImg from '../assets/images/service-warehousing.png';
import serviceCustomsImg from '../assets/images/service-customs.png';
import { SafeImage } from './SafeImage.jsx';
import { WorldMapSvg } from './WorldMapSvg.jsx';

const SERVICES = [
  {
    id: 'freight',
    icon: Truck,
    title: 'Freight Services',
    image: serviceFreightImg,
    imageAlt: 'Container ship and air freight logistics operations',
    description:
      'Our logistics division offers a broad range of transport solutions. Operating in all major countries in the Gulf Region, we provide maximum value for money along with the highest flexibility and consistency in our services.',
    bullets: [
      'LCL Consolidation for land transport',
      'Full Truck loading',
      'Air, sea & hazardous cargo handling',
    ],
  },
  {
    id: 'warehousing',
    icon: Warehouse,
    title: 'Warehousing Facilities',
    image: serviceWarehousingImg,
    imageAlt: 'ASMAS Sohar warehousing and industrial storage containers',
    description:
      'With the support of reputed partners, we provide our clients with secure, weatherproof warehousing facilities across the Middle East. Our central warehouse in Sohar offers easy access to the Port of Sohar, Oman–UAE border, and expressway to Muscat.',
    bullets: [
      'Flexible storage solutions',
      'Efficient inventory management',
      'Temperature-controlled bays available',
    ],
  },
  {
    id: 'customs',
    icon: ShieldCheck,
    title: 'Customs Clearance',
    image: serviceCustomsImg,
    imageAlt: 'Import and export customs clearance documentation',
    description:
      'We provide fast-track customs clearance service for shipments at all sea and air ports of Oman, Qatar, Saudi Arabia, Bahrain & Kuwait with full regulatory compliance.',
    bullets: [
      'Adequate knowledge of customs clearance procedures',
      'Third Party Export-Import Services',
      'IATA / IMDG dangerous goods paperwork',
    ],
  },
];

const HEX_BADGES = [
  { icon: Ship, label: 'ASMAS', sub: 'GCC Logistics', delay: 0.1 },
  { icon: Truck, label: 'FREIGHT', sub: 'Air · Sea · Land', delay: 0.18 },
  { icon: Warehouse, label: 'WAREHOUSING', sub: 'Sohar Hub', delay: 0.26 },
  { icon: FileCheck2, label: 'CUSTOMS', sub: 'Clearance', delay: 0.34 },
];

export const ServicesPage = ({ onNavigateHome, onRequestServiceQuote }) => {
  const [activeCardId, setActiveCardId] = useState(null);

  const scrollToServices = () => {
    const el = document.getElementById('services-cards-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex-1 bg-[#F8F4ED]">
      {/* 1. Hero Banner matching Logistic & Transportation layout */}
      <section className="relative bg-gradient-to-br from-[#061D30] via-[#092942] to-[#0E3656] text-white overflow-hidden">
        {/* Subtle World Map Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
        >
          <WorldMapSvg dotColor="#9CC2E0" opacity={0.45} className="w-[900px] max-w-none h-auto" />
        </div>

        {/* Decorative Copper & Navy Arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 w-96 h-96 rounded-full border-[18px] border-[#C87943]/25"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs text-white/70"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-[#E58E54] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-[#E58E54] font-semibold">Services</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Heading & CTA */}
            <div className="lg:col-span-6">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]"
              >
                <span className="block text-white">Logistic &amp;</span>
                <span className="block text-[#E58E54] mt-1">Transportation</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="mt-5 flex items-center gap-3 text-sm sm:text-base font-bold text-white"
              >
                <span className="w-6 h-[2px] bg-[#E58E54] rounded-full" />
                <span>Moving Your Business Forward</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="mt-3 flex items-start gap-3 text-sm sm:text-[15px] text-white/80 max-w-md leading-relaxed"
              >
                <span className="mt-2.5 w-6 h-[2px] bg-[#E58E54]/60 rounded-full shrink-0" />
                <span>
                  Reliable logistics and transportation solutions for a connected world across Oman &amp; the GCC.
                </span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3 }}
                className="mt-7"
              >
                <motion.button
                  type="button"
                  onClick={scrollToServices}
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#C87943] to-[#E58E54] text-white text-sm font-bold shadow-[0_10px_24px_rgba(200,121,67,0.35)] cursor-pointer group"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </motion.div>
            </div>

            {/* Right Honeycomb / Visual Showcase */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3.5 max-w-lg mx-auto lg:ml-auto">
                {HEX_BADGES.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.9, y: 16 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: item.delay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className={`rounded-2xl p-4 sm:p-5 border backdrop-blur-md transition-colors ${
                        idx === 0
                          ? 'bg-white/10 border-[#E58E54]/45'
                          : 'bg-[#061D30]/70 border-white/15 hover:border-[#E58E54]/55'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#E58E54]/15 border border-[#E58E54]/35 text-[#E58E54] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="mt-3 font-display text-sm font-extrabold tracking-wider text-white">
                        {item.label}
                      </h2>
                      <p className="mt-0.5 text-xs text-white/70">{item.sub}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Smooth Bottom Curve */}
        <div className="relative h-8 sm:h-12 w-full overflow-hidden">
          <svg
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            className="absolute bottom-0 w-full h-full fill-[#F8F4ED]"
          >
            <path d="M0,10 C420,65 1020,65 1440,10 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* 2. Three-Column Service Cards Grid */}
      <section
        id="services-cards-grid"
        className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F8F4ED] via-[#F5EFE6] to-[#F8F4ED]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              const isSelected = activeCardId === service.id;

              return (
                <motion.article
                  key={service.id}
                  onClick={() => setActiveCardId(service.id)}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -8 }}
                  className={`group bg-white rounded-2xl overflow-hidden flex flex-col justify-between border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#C87943] shadow-[0_20px_48px_rgba(200,121,67,0.18)]'
                      : 'border-[#0F172B]/10 shadow-[0_14px_36px_rgba(15,23,43,0.08)] hover:shadow-[0_22px_48px_rgba(15,23,43,0.14)]'
                  }`}
                >
                  <div>
                    {/* Top Card Photo */}
                    <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#061D30]">
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackLabel={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061D30]/45 via-transparent to-transparent" />
                    </div>

                    {/* Floating Icon Badge */}
                    <div className="px-6">
                      <motion.div
                        whileHover={{ rotate: [0, -6, 6, 0] }}
                        transition={{ duration: 0.4 }}
                        className="-mt-7 relative z-10 w-14 h-14 rounded-2xl bg-white border border-[#C87943]/30 shadow-md flex items-center justify-center text-[#C87943]"
                      >
                        <Icon className="w-7 h-7" />
                      </motion.div>

                      {/* Title & Description */}
                      <h2 className="mt-4 font-display text-xl sm:text-2xl font-extrabold text-[#0F172B] group-hover:text-[#0F4C81] transition-colors">
                        {service.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-[#0F172B]/75">
                        {service.description}
                      </p>

                      {/* Bullets */}
                      <ul className="mt-5 space-y-2.5">
                        {service.bullets.map((bullet, bIdx) => (
                          <motion.li
                            key={bullet}
                            initial={{ opacity: 0, x: -8 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.35,
                              delay: 0.15 + bIdx * 0.06,
                            }}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-[#0F172B]/85"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#C87943] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="px-6 pt-5 pb-6 mt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCardId(service.id);
                        onRequestServiceQuote(service.title);
                      }}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172B] hover:text-[#C87943] border-b-2 border-[#C87943] pb-1 transition-colors cursor-pointer group/btn"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 text-[#C87943] transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
