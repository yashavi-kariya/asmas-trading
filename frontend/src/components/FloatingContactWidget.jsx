import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronRight,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  X,
} from 'lucide-react';
import asmasLogo from '../assets/images/asmas-logo.png';
import portHeaderImg from '../assets/images/hero_oman_port_banner.jpg';

export const FloatingContactWidget = ({ onOpenInquiry, onNavigateContact }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-[340px] sm:w-[420px] rounded-3xl bg-gradient-to-b from-white via-[#F8FAFC] to-[#F3F7FB] shadow-[0_24px_60px_rgba(6,29,48,0.28)] border border-white/80 overflow-hidden relative"
          >
            {/* Top Brand + Port Ship Header */}
            <div className="relative px-5 pt-5 pb-4 overflow-hidden border-b border-slate-200/70">
              {/* Right-side Port Image blended into white */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 w-3/5 h-full"
              >
                <img
                  src={portHeaderImg}
                  alt=""
                  className="w-full h-full object-cover object-center opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F8FAFC] via-transparent to-white/40" />
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close contact card"
                className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-[#0F172B] text-[#0F172B] hover:text-white shadow-md inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative z-10 flex items-center gap-3.5 pr-8">
                <div className="shrink-0 pr-3.5 border-r border-slate-300/80">
                  <img
                    src={asmasLogo}
                    alt="ASMAS Trading LLC"
                    className="h-11 w-auto object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-[17px] font-extrabold text-[#0F172B] leading-tight">
                    Company Enquiries &amp;{' '}
                    <span className="text-[#1D6FD8]">Contact</span>
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-600 font-medium">
                    We&apos;re here to help. Get in touch with us.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Rows with Action Pills */}
            <div className="p-4 space-y-2.5">
              {/* Phone / Hotline */}
              <div className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-gradient-to-r from-white to-[#EEF5FF] border border-[#1D6FD8]/12 shadow-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#E3EEFF] text-[#1D6FD8] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold text-slate-500">
                      Phone / Hotline
                    </p>
                    <p className="text-xs sm:text-[13px] font-extrabold text-[#0F172B] tabular-nums truncate">
                      +968 9059 8909
                    </p>
                  </div>
                </div>
                <a
                  href="tel:+96890598909"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#1D6FD8] text-[#0F172B] hover:text-white border border-[#1D6FD8]/25 text-[11px] font-bold shadow-2xs transition-colors shrink-0"
                >
                  <Phone className="w-3 h-3 text-[#1D6FD8] group-hover:text-white" />
                  <span>Call Now</span>
                </a>
              </div>

              {/* Sales & RFQ Desk */}
              <div className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-gradient-to-r from-white to-[#ECF8F5] border border-emerald-600/12 shadow-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#DFF5EE] text-[#0F5146] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold text-slate-500">
                      Sales &amp; RFQ Desk
                    </p>
                    <p className="text-xs sm:text-[13px] font-extrabold text-[#0F172B] truncate">
                      omanops@asmastrade.com
                    </p>
                  </div>
                </div>
                <a
                  href="mailto:omanops@asmastrade.com"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#0F5146] text-[#0F172B] hover:text-white border border-emerald-700/20 text-[11px] font-bold shadow-2xs transition-colors shrink-0"
                >
                  <Mail className="w-3 h-3 text-[#0F5146]" />
                  <span>Send Email</span>
                </a>
              </div>

              {/* Oman Operations */}
              <div className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-gradient-to-r from-white to-[#FFF4EA] border border-[#C87943]/15 shadow-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#FDEBD9] text-[#C87943] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold text-slate-500">
                      Oman Operations
                    </p>
                    <p className="text-xs font-extrabold text-[#0F172B] truncate">
                      Muttrah, Muscat &amp; Sohar Port Hub
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigateContact();
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white hover:bg-[#C87943] text-[#0F172B] hover:text-white border border-[#C87943]/30 text-[11px] font-bold shadow-2xs transition-colors cursor-pointer shrink-0"
                >
                  <MapPin className="w-3 h-3 text-[#C87943]" />
                  <span>View Location</span>
                </button>
              </div>

              {/* Two Pill CTA Buttons */}
              <div className="pt-1.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenInquiry();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#062348] to-[#1354A6] hover:from-[#0A3162] hover:to-[#1967CA] text-white text-xs font-bold shadow-[0_8px_18px_rgba(19,84,166,0.3)] transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Quick Enquiry</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-80" />
                </button>

                <a
                  href="https://api.whatsapp.com/send?phone=96890598909&text=Hello%20ASMAS%20Trading%2C%20I%20have%20an%20enquiry."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#169C46] to-[#25D366] hover:from-[#13883C] hover:to-[#1FB858] text-white text-xs font-bold shadow-[0_8px_18px_rgba(37,211,102,0.3)] transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>

              {/* Bottom Divider Link */}
              <div className="pt-2 pb-1 flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-200" />
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigateContact();
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F4C81] hover:text-[#C87943] transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open Full Contact Page</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <div className="flex-1 h-px bg-slate-200" />
              </div>
            </div>

            {/* Bottom Maritime Accent Ribbon */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[#061D30] via-[#1D6FD8] to-[#C87943]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Icon Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-expanded={open}
        aria-label="Open company enquiries and contact details"
        title="Enquiries & Contact"
        className="relative w-14 h-14 rounded-full inline-flex items-center justify-center bg-gradient-to-br from-[#061D30] via-[#0F4C81] to-[#C87943] text-white shadow-[0_12px_28px_rgba(6,29,48,0.35)] border-2 border-white/80 transition-shadow hover:shadow-[0_16px_34px_rgba(200,121,67,0.45)] cursor-pointer"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageSquare className="w-5 h-5" />
        )}
      </motion.button>
    </div>
  );
};
