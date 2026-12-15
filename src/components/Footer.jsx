import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark.jsx';

const SOCIAL_ITEMS = [
  {
    name: 'Facebook',
    path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
  },
  {
    name: 'LinkedIn',
    path: 'M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z',
  },
  {
    name: 'YouTube',
    path: 'M21.543 6.498C22 8.28 22 12 22 12s0 3.72-.457 5.502c-.254.985-.997 1.76-1.938 2.022C17.896 20 12 20 12 20s-5.893 0-7.605-.476c-.945-.266-1.687-1.04-1.938-2.022C2 15.72 2 12 2 12s0-3.72.457-5.502c.254-.985.997-1.76 1.938-2.022C6.107 4 12 4 12 4s5.896 0 7.605.476c.945.266 1.687 1.04 1.938 2.022zM10 15.5l6-3.5-6-3.5v7z',
  },
  {
    name: 'Instagram',
    path: 'M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm6.406-8.406a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z',
  },
];

export const Footer = ({
  categories,
  onNavigate,
  onSelectCategory,
  onOpenGallery,
  onOpenLegal,
}) => {
  return (
    <footer className="relative bg-gradient-to-b from-[#061D30] to-[#061D30] text-white overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-16"
      >
        {/* Four-Column Desktop Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Logo, Summary & Socials */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="ASMAS Trading LLC Home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E58E54] rounded"
            >
              <BrandMark variant="white" showTagline={true} />
            </a>

            <p className="mt-4 text-sm leading-relaxed text-white/80 max-w-xs">
              Your trusted partner for high-quality sampling supplies and global
              trade solutions.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_ITEMS.map((social) => (
                <motion.a
                  key={social.name}
                  href="#contact-cta"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact-cta');
                  }}
                  aria-label={`Follow ASMAS on ${social.name}`}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ duration: 0.16 }}
                  className="w-8 h-8 rounded-full bg-white text-[#0F172B] hover:bg-[#C87943] hover:text-white flex items-center justify-center transition-colors shadow-xs"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-[#E58E54] tracking-wide">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'products', label: 'Products' },
                { id: 'logistics', label: 'Logistics' },
                { id: 'gallery', label: 'Gallery' },
                { id: 'contact-cta', label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() =>
                      link.id === 'gallery' ? onOpenGallery() : onNavigate(link.id)
                    }
                    className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#E58E54] transition-colors cursor-pointer group"
                  >
                    <ChevronRight
                      className="w-3.5 h-3.5 text-[#E58E54] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Dynamic Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-[#E58E54] tracking-wide">
              Our Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#E58E54] transition-colors cursor-pointer group"
                  >
                    <ChevronRight
                      className="w-3.5 h-3.5 text-[#E58E54] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>{cat.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-[#E58E54] tracking-wide">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/85">
              <li>
                <a
                  href="tel:+96890598909"
                  className="inline-flex items-center gap-2.5 hover:text-[#E58E54] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E58E54] shrink-0" aria-hidden="true" />
                  <span>+968 9059 8909 / +968 9595 2295</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:omanops@asmastrade.com"
                  className="inline-flex items-center gap-2.5 hover:text-[#E58E54] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E58E54] shrink-0" aria-hidden="true" />
                  <span>omanops@asmastrade.com</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E58E54] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Muttrah, Muscat, Sultanate of Oman
                  <span className="block text-xs text-white/60 mt-0.5">
                    Sun–Thu: 9:00 AM – 5:00 PM (Sohar Warehouse)
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/14 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white/75 pb-6 sm:pb-8">
          <p>&copy; 2025 ASMAS Trading LLC. All Rights Reserved.</p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#E58E54] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#E58E54] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </motion.div>

      {/* Iconic Bottom-Right Curved Orange & Warm-White Decorative Wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 leading-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14"
        >
          <path
            d="M780 76 C 1020 52, 1240 20, 1440 0 L 1440 76 Z"
            fill="#C87943"
          />
          <path
            d="M0 76 C 360 44, 720 68, 1080 42 C 1250 30, 1360 18, 1440 14 L 1440 76 Z"
            fill="#F8F4ED"
          />
        </svg>
      </div>
    </footer>
  );
};
