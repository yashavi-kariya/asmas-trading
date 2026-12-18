import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { useQuoteCart } from '../context/QuoteCartContext.jsx';
import { BrandMark } from './BrandMark.jsx';
import { SafeImage } from './SafeImage.jsx';
import { ASSET_IMAGES } from '../data/catalog.js';
const CATEGORY_PREVIEW_IMAGES = {
  'cat-sampling-cans-bottles': ASSET_IMAGES.waterFilters,
  'cat-oil-measurement': ASSET_IMAGES.airSampling,
  'cat-lab-safety': ASSET_IMAGES.safetyGloves,
  'cat-dg-packaging': ASSET_IMAGES.samplingBags,

  
};
const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: '#contact-cta',
    path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
  },
  {
    name: 'LinkedIn',
    href: '#contact-cta',
    path: 'M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z',
  },
  {
    name: 'YouTube',
    href: '#contact-cta',
    path: 'M21.543 6.498C22 8.28 22 12 22 12s0 3.72-.457 5.502c-.254.985-.997 1.76-1.938 2.022C17.896 20 12 20 12 20s-5.893 0-7.605-.476c-.945-.266-1.687-1.04-1.938-2.022C2 15.72 2 12 2 12s0-3.72.457-5.502c.254-.985.997-1.76 1.938-2.022C6.107 4 12 4 12 4s5.896 0 7.605.476c.945.266 1.687 1.04 1.938 2.022zM10 15.5l6-3.5-6-3.5v7z',
  },
  {
    name: 'Instagram',
    href: '#contact-cta',
    path: 'M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm6.406-8.406a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z',
  },
];
export const Navbar = ({
  categories,
  activeSection,
  onNavigate,
  onSelectCategory,
  onOpenQuote,
  onOpenGallery,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const { totalItemsCount, openDrawer } = useQuoteCart();
  const dropdownRef = useRef(null);
  const servicesRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (servicesRef.current && !servicesRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);
  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    setServicesOpen(false);
    if (sectionId === 'gallery') {
      onOpenGallery();
      return;
    }
    onNavigate(sectionId);
  };
  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Information Bar (smoothly collapses on scroll for sleek floating header) */}
      <AnimatePresence initial={false}>
        {!scrolled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 36, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block bg-[#061D30] text-white/95 border-b border-white/10 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between text-xs">
              <div className="flex items-center gap-5">
                <a
                  href="mailto:omanops@asmastrade.com"
                  className="inline-flex items-center gap-1.5 hover:text-[#E58E54] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 text-[#E58E54]" aria-hidden="true" />
                  <span>omanops@asmastrade.com</span>
                </a>
                <a
                  href="tel:+96890598909"
                  className="inline-flex items-center gap-1.5 hover:text-[#E58E54] transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E58E54]" aria-hidden="true" />
                  <span>+968 9059 8909</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-white/85 whitespace-nowrap">
                  <MapPin className="w-3.5 h-3.5 text-[#E58E54]" aria-hidden="true" />
                  <span>Muttrah, Muscat · Sultanate of Oman</span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="hidden xl:inline-flex items-center gap-1.5 text-white/75">
                  <Clock className="w-3.5 h-3.5 text-[#E58E54]" aria-hidden="true" />
                  <span>Sun–Thu: 9 AM – 5 PM GST</span>
                </span>

                <div className="flex items-center gap-2">
                  {SOCIAL_LINKS.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('contact-cta');
                      }}
                      aria-label={`ASMAS on ${social.name}`}
                      whileHover={{ y: -2, scale: 1.1 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ duration: 0.16 }}
                      className="w-5.5 h-5.5 rounded-full bg-white/12 text-white flex items-center justify-center hover:bg-[#C87943] transition-colors"
                    >
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d={social.path} />
                      </svg>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Main Morphing Navigation Bar (transitions into floating glassmorphic card on scroll) */}
      <div className={`transition-all duration-300 ${scrolled ? 'px-3 sm:px-6 pt-2.5' : ''}`}>
        <motion.div
          layout
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className={`mx-auto transition-all duration-300 ${scrolled
              ? 'max-w-7xl rounded-2xl bg-white/90 backdrop-blur-xl shadow-[0_14px_38px_rgba(17,42,60,0.14)] border border-[#0F172B]/12'
              : 'w-full bg-white/95 backdrop-blur-md border-b border-[#0F172B]/10'
            }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-6">
            {/* Left: Animated Brand Logo */}
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              aria-label="ASMAS Trading LLC Home"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943] rounded-md"
            >
              <BrandMark variant="navy" />
            </motion.a>
            {/* Center: Frosted Pill Dock Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-[#F4ECE1]/75 border border-[#0F172B]/10 shadow-inner"
            >
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'products', label: 'Products' },
              ].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-4 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943] ${isActive ? 'text-white' : 'text-[#0F172B] hover:text-[#C87943]'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0F172B] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
              {/* Categories 4-Column Mega-Menu Dropdown inside Pill Dock */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="menu"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className={`relative px-4 py-1.5 rounded-full inline-flex items-center gap-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943] ${dropdownOpen
                      ? 'bg-[#C87943] text-white shadow-xs'
                      : 'text-[#0F172B] hover:text-[#C87943]'
                    }`}
                >
                  <span className="relative z-10">Categories</span>
                  <ChevronDown
                    className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''
                      }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="fixed left-1/2 -translate-x-1/2 top-[68px] md:top-[76px] pt-3 w-[min(94vw,1060px)] z-50"
                    >
                      <div className="bg-white/98 backdrop-blur-xl rounded-2xl shadow-[0_24px_60px_rgba(17,42,60,0.2)] border border-[#0F172B]/12 p-5 overflow-hidden">
                        {/* Mega-Menu Header */}
                        <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#0F172B]/10">
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C87943]">
                              ASMAS Product Categories
                            </span>
                            <p className="text-xs text-[#0F172B]/70 mt-0.5">
                              Select a category to filter our IATA, UN &amp; API-certified sampling catalog
                            </p>
                          </div>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setDropdownOpen(false);
                              onSelectCategory('all');
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F8F4ED] hover:bg-[#0F172B] text-[#0F172B] hover:text-white border border-[#0F172B]/12 text-xs font-semibold transition-colors cursor-pointer group"
                          >
                            <span>View All Categories</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>
                        {/* 4-Column Category Grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                          {categories.map((cat, idx) => {
                            const previewImg =
                              CATEGORY_PREVIEW_IMAGES[cat.id] || ASSET_IMAGES.airSampling;
                            return (
                              <motion.button
                                key={cat.id}
                                type="button"
                                role="menuitem"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2, delay: idx * 0.04 }}
                                whileHover={{ y: -3 }}
                                onClick={() => {
                                  setDropdownOpen(false);
                                  onSelectCategory(cat.id);
                                }}
                                className="text-left rounded-xl p-3.5 bg-[#F8F4ED] hover:bg-[#F8F4ED] border border-[#0F172B]/10 hover:border-[#C87943]/50 transition-all flex flex-col justify-between group cursor-pointer"
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 mb-2.5">
                                    <span className="font-display text-xs font-extrabold uppercase tracking-wide text-[#0F172B] group-hover:text-[#C87943] transition-colors line-clamp-1">
                                      {cat.name}
                                    </span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#294F6B] group-hover:text-[#C87943] shrink-0 transition-transform group-hover:translate-x-0.5" />
                                  </div>
                                  <div className="h-28 w-full rounded-lg bg-white border border-[#0F172B]/8 flex items-center justify-center p-2 overflow-hidden">
                                    <SafeImage
                                      src={previewImg}
                                      alt={cat.name}
                                      loading="eager"
                                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-108"
                                    />
                                  </div>
                                  <p className="mt-2.5 text-[11.5px] leading-snug text-[#0F172B]/75 line-clamp-2">
                                    {cat.description}
                                  </p>
                                </div>
                                <div className="mt-3 pt-2 border-t border-[#0F172B]/8 flex items-center justify-between text-[11px] font-semibold text-[#294F6B]">
                                  <span>{cat.productCount} Items</span>
                                  <span className="text-[#C87943] opacity-0 group-hover:opacity-100 transition-opacity">
                                    Browse →
                                  </span>
                                </div>
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {/* Services Dropdown inside Pill Dock */}
              <div
                ref={servicesRef}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                  onClick={() => handleNavClick('logistics')}
                  className={`relative px-4 py-1.5 rounded-full inline-flex items-center gap-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943] ${activeSection === 'logistics'
                      ? 'text-white'
                      : servicesOpen
                        ? 'text-[#C87943]'
                        : 'text-[#0F172B] hover:text-[#C87943]'
                    }`}
                >
                  {activeSection === 'logistics' && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0F172B] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">Services</span>
                  <ChevronDown
                    className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''
                      }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 z-50"
                    >
                      <div className="bg-white/98 backdrop-blur-xl rounded-2xl shadow-[0_20px_48px_rgba(17,42,60,0.18)] border border-[#0F172B]/12 p-2 space-y-1">
                        <motion.button
                          type="button"
                          role="menuitem"
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.15 }}
                          onClick={() => handleNavClick('logistics')}
                          className="w-full text-left px-4 py-3 rounded-xl hover:bg-[#F8F4ED] transition-colors flex items-center justify-between gap-2 group cursor-pointer"
                        >
                          <div>
                            <div className="text-xs font-extrabold tracking-wide uppercase text-[#0F172B] group-hover:text-[#C87943] transition-colors">
                              LOGISTIC &amp; TRANSPORTATION
                            </div>
                            <div className="text-[11px] text-[#0F172B]/65 mt-0.5">
                              Freight, Sohar Warehousing &amp; Customs
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C87943] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {[
                { id: 'contact-cta', label: 'Contact' },
              ].map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-4 py-1.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943] ${isActive ? 'text-white' : 'text-[#0F172B] hover:text-[#C87943]'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0F172B] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right: Quote Basket, Gradient Quote CTA & Mobile Menu Toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <motion.button
                type="button"
                onClick={openDrawer}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                aria-label={`Open quote basket (${totalItemsCount} items)`}
                className="relative inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#F4ECE1] hover:bg-[#0F172B] text-[#0F172B] hover:text-white border border-[#0F172B]/12 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943]"
              >
                <ClipboardList className="w-4 h-4 text-[#C87943]" aria-hidden="true" />
                <span className="hidden xl:inline">Quote List</span>
                {totalItemsCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#C87943] text-white text-[11px] font-bold tabular-nums">
                    {totalItemsCount}
                  </span>
                )}
              </motion.button>

              <motion.button
                type="button"
                onClick={onOpenQuote}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.16 }}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C87943] to-[#D6783D] hover:from-[#B25C27] hover:to-[#C87943] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(196,106,50,0.32)] transition-all whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C87943]"
              >
                <span>Get a Quote</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F4ECE1]/80 text-[#0F172B] hover:bg-[#0F172B] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943]"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-3 mt-2 rounded-2xl bg-white/98 backdrop-blur-xl border border-[#0F172B]/12 shadow-2xl max-h-[80vh] overflow-y-auto"
          >
            <div className="px-5 py-4 space-y-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'products', label: 'Products' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="w-full text-left px-3 py-3 rounded-xl text-[15px] font-semibold text-[#0F172B] hover:bg-[#F8F4ED] hover:text-[#C87943] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}

              {/* Expandable Mobile Categories */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-[15px] font-semibold text-[#0F172B] hover:bg-[#F8F4ED] hover:text-[#C87943] transition-colors cursor-pointer"
                >
                  <span>Categories</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pl-4 pr-2 space-y-1"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          onSelectCategory('all');
                        }}
                        className="w-full text-left px-3 py-2.5 text-sm font-semibold text-[#0F172B] hover:text-[#C87943] cursor-pointer"
                      >
                        All Products
                      </button>
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            onSelectCategory(cat.id);
                          }}
                          className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#0F172B]/85 hover:text-[#C87943] cursor-pointer"
                        >
                          {cat.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                { id: 'logistics', label: 'Services' },
                { id: 'contact-cta', label: 'Contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="w-full text-left px-3 py-3 rounded-xl text-[15px] font-semibold text-[#0F172B] hover:bg-[#F8F4ED] hover:text-[#C87943] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-3 mt-2 border-t border-[#0F172B]/10 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openDrawer();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F4ECE1] border border-[#0F172B]/12 text-[#0F172B] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ClipboardList className="w-4 h-4 text-[#C87943]" />
                  <span>Quote Basket ({totalItemsCount})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#C87943] to-[#D6783D] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-2 pt-1 text-xs text-[#294F6B]">
                  <a href="mailto:omanops@asmastrade.com" className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#C87943]" />
                    omanops@asmastrade.com
                  </a>
                  <a href="tel:+96890598909" className="inline-flex items-center gap-1.5 tabular-nums">
                    <Phone className="w-3.5 h-3.5 text-[#C87943]" />
                    +968 9059 8909
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
