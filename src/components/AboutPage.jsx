import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PageHeroBanner } from './PageHeroBanner.jsx';

const CORPORATE_VALUES = [
  'Our most valuable capital is our people, partners and customers.',
  'We are committed to uncompromising integrity and work ethics.',
  'We share ideas, thoughts, and resources to accomplish goals for mutual benefits.',
  'We are dedicated to quality, innovation, efficiency and loyalty in all that we do.',
];

const CORE_STRENGTHS = [
  'Long term commitments to our clients.',
  'Management team of professionals having a wealth of product and functional experience and expertise.',
  'Qualified, competent and highly motivated sales force.',
  'Operational practices focused on identifying, understanding and meeting client expectations.',
  'Well-organized and efficient procurement capability from local and overseas sources.',
  'Highly flexible style of management providing fast and accurate responses to client inquiries.',
  'Well-established and time-tested logistics setup across Middle East countries.',
];

export const AboutPage = ({ onNavigateHome, onOpenQuote, onExploreProducts }) => {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div className="flex-1 bg-[#F8F4ED]">
      <PageHeroBanner
        titlePrimary="ABOUT"
        titleHighlight="ASMAS TRADING"
        breadcrumbLabel="ABOUT US"
        onNavigateHome={onNavigateHome}
      />

      {/* 2. Company Overview & Nature of Business */}
      <section className="relative bg-gradient-to-b from-[#F8F4ED] via-[#F4ECE1] to-[#F9F6F1] py-16 sm:py-20 lg:py-24 overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -16, 0], y: [0, 12, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-10 right-0 w-80 h-80 rounded-full bg-[#C87943]/10 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Company Overview */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] uppercase text-[#0F172B]">
                <span className="w-6 h-[2px] bg-[#C87943] rounded-full" aria-hidden="true" />
                <span>COMPANY OVERVIEW</span>
              </div>

              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#061D30]">
                ASMAS TRADING LLC
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-[#C87943]">
                AMAN SAMPLING MATERIAL AND SUPPLIES TRADING LLC
              </p>

              <div className="mt-4 w-20 h-[3px] rounded-full bg-gradient-to-r from-[#C87943] to-[#0F172B]" />

              <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#0F172B]/85">
                <p>
                  Leading Trading House, <strong className="text-[#0F172B]">“ASMAS TRADING LLC”</strong> is a recognized independent and reliable supplier of hydrocarbons/chemicals sampling products based in the Sultanate of Oman. Our wide range of products includes various sizes of Metal/SS cans and drums, clear &amp; amber glass bottles, Dangerous goods packing material, customized closures, oil dipping tapes, PET bottles, sampling grabbers and many more.
                </p>
                <p>
                  As a company, we are always keeping our supply with high-quality products at reasonable prices. We have been serving many different industries including Refineries, Terminals &amp; Inspection agencies, in Middle East countries for more than five years.
                </p>
                <p>
                  Our Product Lineup covers Clear &amp; Amber Boston round type Glass bottles from 125 ml to 1000 ml and Rectangular Metal cans from 1L to 5L and many more. Provided products are preferred by many customers for being best in quality and availability at affordable prices. These items are delivered with the commitment of the right time delivery for customers’ convenience accordingly.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  onClick={onExploreProducts}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172B] hover:bg-[#061D30] text-white text-sm font-semibold shadow-[0_8px_20px_rgba(25,59,83,0.22)] transition-colors cursor-pointer group"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={onOpenQuote}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C87943] hover:bg-[#AA5927] text-white text-sm font-semibold shadow-[0_8px_20px_rgba(196,106,50,0.28)] transition-colors cursor-pointer"
                >
                  <span>Request a Quote</span>
                </motion.button>
              </div>
            </motion.div>

            {/* Right Column: Nature of Business Dark Navy Feature Card */}
            <motion.div
              initial={{ opacity: 0, x: 24, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl bg-gradient-to-br from-[#061D30] via-[#0F172B] to-[#0F172B] text-white p-7 sm:p-9 shadow-[0_24px_56px_rgba(17,42,60,0.28)] border border-white/10 overflow-hidden">
                {/* Decorative corner orb */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/8"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#C87943]/20 blur-2xl"
                />

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 text-[#E58E54] flex items-center justify-center">
                    <Award className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-extrabold tracking-wide uppercase">
                    NATURE OF BUSINESS
                  </h3>

                  <div className="mt-3 w-12 h-[2.5px] rounded-full bg-[#C87943]" />

                  <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-relaxed text-white/85">
                    <p>
                      A sophisticated statistical measurement of market studies and constant review of data sets our products far ahead of the competition, as proven leaders in the field. Quality materials are procured only from approved supplier-partners held to the highest standards through incoming inspections and product reliability tracking.
                    </p>
                    <p>
                      We are dedicated to providing quality materials, services, and products that meet or exceed our customers’ expectations with a true sense of partnership.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Corporate Values & Our Core Strengths */}
      <section className="relative bg-gradient-to-b from-[#E7EEF4] via-[#EFF4F8] to-[#E6EDF3] py-16 sm:py-20 lg:py-24 overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 18, 0], y: [0, -10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -left-20 top-10 w-80 h-80 rounded-full bg-[#0F172B]/10 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -16, 0], y: [0, 12, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-0 right-10 w-80 h-80 rounded-full bg-[#C87943]/12 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Card: Corporate Values */}
            <motion.article
              onClick={() => setSelectedCard('values')}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className={`group card-border-shell cursor-pointer ${
                selectedCard === 'values'
                  ? 'is-active'
                  : 'shadow-[0_12px_32px_rgba(25,59,83,0.08)]'
              }`}
            >
              <div className="relative z-10 h-full bg-white rounded-[14px] p-7 sm:p-9 overflow-hidden">
                <div
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0F172B] via-[#C87943] to-[#0F172B] transition-transform duration-300 origin-center ${
                    selectedCard === 'values' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F8F4ED] border border-[#C87943]/25 text-[#C87943] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172B] tracking-wide uppercase">
                    CORPORATE VALUES
                  </h3>
                </div>

                <p className="mt-3 text-sm text-[#0F172B]/70 pb-5 border-b border-[#0F172B]/10">
                  Our values serve as our compass, guiding every transaction and corporate strategy across the GCC region.
                </p>

                <ul className="mt-6 space-y-4">
                  {CORPORATE_VALUES.map((value, idx) => (
                    <motion.li
                      key={value}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0F172B]/90 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#0F172B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{value}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.article>

            {/* Right Card: Our Core Strengths */}
            <motion.article
              onClick={() => setSelectedCard('strengths')}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className={`group card-border-shell cursor-pointer ${
                selectedCard === 'strengths'
                  ? 'is-active'
                  : 'shadow-[0_12px_32px_rgba(25,59,83,0.08)]'
              }`}
            >
              <div className="relative z-10 h-full bg-white rounded-[14px] p-7 sm:p-9 overflow-hidden">
                <div
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0F172B] via-[#C87943] to-[#0F172B] transition-transform duration-300 origin-center ${
                    selectedCard === 'strengths' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E7EEF4] border border-[#0F172B]/20 text-[#0F172B] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172B] tracking-wide uppercase">
                    OUR CORE STRENGTHS
                  </h3>
                </div>

                <p className="mt-3 text-sm text-[#0F172B]/70 pb-5 border-b border-[#0F172B]/10">
                  Our execution capabilities keep us far ahead of competitors, ensuring client retention and secure logistics.
                </p>

                <ul className="mt-6 space-y-3.5">
                  {CORE_STRENGTHS.map((strength, idx) => (
                    <motion.li
                      key={strength}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0F172B]/90 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#C87943] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{strength}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </div>
  );
};
