import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Link2, Mail, MapPin, Package, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark.jsx';

const SOCIAL_ITEMS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/people/ASMAS-Trading/100063644330256/',
    path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
  },
  {
    name: 'Twitter / X',
    href: 'https://x.com/AsmasTrade',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/asmastrade/',
    path: 'M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm6.406-8.406a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z',
  },
  {
    name: 'Pinterest',
    href: 'https://in.pinterest.com/asmastrade/',
    path: 'M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/asmastrade',
    path: 'M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/channel/UC3y0LYoWSmB7ucChLFXIFzw/featured',
    path: 'M21.543 6.498C22 8.28 22 12 22 12s0 3.72-.457 5.502c-.254.985-.997 1.76-1.938 2.022C17.896 20 12 20 12 20s-5.893 0-7.605-.476c-.945-.266-1.687-1.04-1.938-2.022C2 15.72 2 12 2 12s0-3.72.457-5.502c.254-.985.997-1.76 1.938-2.022C6.107 4 12 4 12 4s5.896 0 7.605.476c.945.266 1.687 1.04 1.938 2.022zM10 15.5l6-3.5-6-3.5v7z',
  },
  {
    name: 'WhatsApp',
    href: 'https://api.whatsapp.com/send?phone=96890598909&text=Dear%20ASMAS%20Trading%20LLC,%20I%20would%20like%20to%20know..',
    path: 'M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.08c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.41-.25.69-.15.28.1 1.77.84 2.07.99.3.15.5.23.58.36.08.13.08.76-.17 1.46z',
  },
  {
    name: 'Email',
    href: 'mailto:omanops@asmastrade.com',
    path: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z',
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
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-9 pb-6 sm:pt-11"
      >
        {/* 4 Columns Desktop | 2 Columns Tablet | Stacked Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-0 lg:divide-x lg:divide-white/10">
          {/* Column 1: Logo, Summary & Outlined Socials */}
          <div className="lg:pr-8">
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

            <p className="mt-3 text-sm leading-relaxed text-white/80 max-w-xs">
              Your trusted partner for high-quality sampling supplies and global
              trade solutions.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {SOCIAL_ITEMS.map((social) => {
                const isExternal = social.href.startsWith('http');
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    title={social.name}
                    aria-label={
                      social.name === 'Email'
                        ? 'Email ASMAS Trading LLC'
                        : `Connect with ASMAS on ${social.name}`
                    }
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.16 }}
                    className="w-9 h-9 rounded-full border border-[#E58E54]/60 text-[#E58E54] hover:bg-[#C87943] hover:border-[#C87943] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:px-8">
            <div className="inline-flex flex-col">
              <h3 className="font-display text-base font-bold text-white tracking-wide inline-flex items-center gap-2">
                <Link2 className="w-4 h-4 text-[#E58E54]" aria-hidden="true" />
                <span>Quick Links</span>
              </h3>
              <span className="mt-2 w-10 h-[2px] rounded-full bg-[#E58E54]" aria-hidden="true" />
            </div>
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
          <div className="lg:px-8">
            <div className="inline-flex flex-col">
              <h3 className="font-display text-base font-bold text-white tracking-wide inline-flex items-center gap-2">
                <Package className="w-4 h-4 text-[#E58E54]" aria-hidden="true" />
                <span>Our Products</span>
              </h3>
              <span className="mt-2 w-10 h-[2px] rounded-full bg-[#E58E54]" aria-hidden="true" />
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#E58E54] transition-colors cursor-pointer group text-left"
                  >
                    <ChevronRight
                      className="w-3.5 h-3.5 text-[#E58E54] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>{cat.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:pl-8">
            <div className="inline-flex flex-col">
              <h3 className="font-display text-base font-bold text-white tracking-wide inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E58E54]" aria-hidden="true" />
                <span>Contact Info</span>
              </h3>
              <span className="mt-2 w-10 h-[2px] rounded-full bg-[#E58E54]" aria-hidden="true" />
            </div>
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

        {/* Bottom Copyright, GCC Flags & Developer Credit Bar */}
        <div className="mt-7 pt-5 border-t border-white/14 flex flex-col items-center text-center gap-2.5 text-xs sm:text-[13px] text-white/80 pb-7 sm:pb-8">
          <p className="tracking-wide leading-relaxed max-w-4xl">
            &copy; Copyright 2026 |{' '}
            <strong className="font-bold text-white">ASMAS TRADING</strong> | All Rights Reserved | SUPPLIES, SERVICES &amp; LOGISTICS @ ONE POINT!!!
          </p>

          {/* 6 GCC Country Flags */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 py-1.5" aria-label="GCC Countries Served">
            {/* Oman */}
            <svg width="48" height="30" viewBox="0 0 36 22" className="rounded-[3px] shadow-sm ring-1 ring-white/20" role="img" aria-label="Oman">
              <rect width="36" height="7.33" fill="#FFFFFF" />
              <rect y="7.33" width="36" height="7.34" fill="#D81E27" />
              <rect y="14.67" width="36" height="7.33" fill="#00802F" />
              <rect width="10.5" height="22" fill="#D81E27" />
              <circle cx="5.25" cy="5.2" r="2.1" fill="none" stroke="#FFFFFF" strokeWidth="1" />
            </svg>

            {/* Qatar */}
            <svg width="48" height="30" viewBox="0 0 36 22" className="rounded-[3px] shadow-sm ring-1 ring-white/20" role="img" aria-label="Qatar">
              <rect width="36" height="22" fill="#8A1538" />
              <polygon points="0,0 11,0 13.5,1.22 11,2.44 13.5,3.66 11,4.88 13.5,6.11 11,7.33 13.5,8.55 11,9.77 13.5,11 11,12.22 13.5,13.44 11,14.66 13.5,15.88 11,17.11 13.5,18.33 11,19.55 13.5,20.77 11,22 0,22" fill="#FFFFFF" />
            </svg>

            {/* Saudi Arabia */}
            <svg width="48" height="30" viewBox="0 0 36 22" className="rounded-[3px] shadow-sm ring-1 ring-white/20" role="img" aria-label="Saudi Arabia">
              <rect width="36" height="22" fill="#006C35" />
              <path d="M9 8.5 H27 M11 10.5 H25 M13 12.2 H23" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M11 15.2 H25 L26.5 14.5" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" fill="none" />
            </svg>

            {/* Kuwait */}
            <svg width="48" height="30" viewBox="0 0 36 22" className="rounded-[3px] shadow-sm ring-1 ring-white/20" role="img" aria-label="Kuwait">
              <rect width="36" height="7.33" fill="#007A3D" />
              <rect y="7.33" width="36" height="7.34" fill="#FFFFFF" />
              <rect y="14.67" width="36" height="7.33" fill="#CE1126" />
              <polygon points="0,0 9.5,6.5 9.5,15.5 0,22" fill="#000000" />
            </svg>

            {/* UAE */}
            <svg width="48" height="30" viewBox="0 0 36 22" className="rounded-[3px] shadow-sm ring-1 ring-white/20" role="img" aria-label="UAE">
              <rect width="36" height="7.33" fill="#00732F" />
              <rect y="7.33" width="36" height="7.34" fill="#FFFFFF" />
              <rect y="14.67" width="36" height="7.33" fill="#000000" />
              <rect width="9" height="22" fill="#FF0000" />
            </svg>

            {/* Bahrain */}
            <svg width="48" height="30" viewBox="0 0 36 22" className="rounded-[3px] shadow-sm ring-1 ring-white/20" role="img" aria-label="Bahrain">
              <rect width="36" height="22" fill="#CE1126" />
              <polygon points="0,0 10.5,0 14,2.2 10.5,4.4 14,6.6 10.5,8.8 14,11 10.5,13.2 14,15.4 10.5,17.6 14,19.8 10.5,22 0,22" fill="#FFFFFF" />
            </svg>
          </div>

          <p className="text-xs text-white/75">
            Website Developed &amp; Maintained by{' '}
            <span className="text-white/95 font-medium">
              TechnoAdviser Technologies Private Limited
            </span>
          </p>

          <div className="flex items-center gap-4 text-xs text-white/65">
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
          className="w-full h-7 sm:h-9"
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
