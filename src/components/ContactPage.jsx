import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Globe,
  Loader2,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  Plus,
  Send,
  ShieldAlert,
  Sparkles,
  User,
  Warehouse,
} from 'lucide-react';
import { submitInquiry } from '../services/api.js';
import { PageHeroBanner } from './PageHeroBanner.jsx';
import { WorldMapSvg } from './WorldMapSvg.jsx';

const GCC_COUNTRIES = [
  'Oman',
  'UAE',
  'Qatar',
  'Saudi Arabia',
  'Kuwait',
  'Bahrain',
];

const INQUIRY_MODES = [
  {
    id: 'Product Quotation (Sampling Supplies)',
    label: 'Sampling Supplies',
    chips: [
      'Boston Glass Bottles (125–1000 ml)',
      'IATA Metal Cans (1L–5L)',
      'SS Sampling Grabbers',
      'TOSIN Kits & Hydrometers',
      'Draeger Gas Tubes',
    ],
  },
  {
    id: 'IATA / UN Dangerous Goods Packaging',
    label: 'DG Packaging',
    chips: [
      'UN 4G / 4GV Export Boxes',
      'Epoxy-Coated Containers',
      'Serialized Security Seals',
      'Custom Hazard Labels',
    ],
  },
  {
    id: 'Logistics & Sohar Warehousing',
    label: 'Logistics & Sohar',
    chips: [
      'Sohar Temp-Controlled Storage',
      'FCL / LCL Sea Freight',
      'Hazardous Customs Clearance',
      '3rd-Party Export-Import',
    ],
  },
];

const PRIORITIES = [
  { id: 'Standard (24h)', label: 'Standard', note: '24h Response' },
  { id: 'Urgent / Vessel Dispatch', label: 'Urgent Dispatch', note: 'Same-Day Desk' },
  { id: 'Annual / Tender Supply', label: 'Contract / Tender', note: 'Volume Pricing' },
];

const INCOTERMS = ['EXW Muscat', 'FOB Sohar', 'CIF GCC Port', 'DDP Site'];

const OFFICE_CARDS = [
  {
    id: 'muscat',
    icon: Building2,
    title: 'Muscat Head Office',
    subtitle: 'Muttrah, Muscat, Sultanate of Oman',
    sla: 'Same-Day Quote Response',
    coords: '23.6143° N, 58.5922° E',
    detail: 'Commercial trading desk, tender quotations, and GCC account management.',
  },
  {
    id: 'sohar',
    icon: Warehouse,
    title: 'Sohar Central Warehouse',
    subtitle: 'Sohar Industrial Port Hub, Oman',
    sla: '24/7 Monitored Storage',
    coords: '24.3642° N, 56.7468° E',
    detail: 'Weatherproof & temperature-controlled storage for sampling & hazardous stock.',
  },
  {
    id: 'gcc',
    icon: Globe,
    title: 'GCC & Global Dispatch',
    subtitle: 'Air, Sea & Land Multimodal',
    sla: '1–3 Day GCC Transit',
    coords: 'Oman · UAE · KSA · QA · KW · BH',
    detail: 'Express cross-border delivery and hazardous customs clearance across all GCC ports.',
  },
];

function useOmanDeskStatus() {
  const [status, setStatus] = useState({ timeStr: '', isOpen: true });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      // Muscat, Oman is Gulf Standard Time (UTC+4, no DST)
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const omanDate = new Date(utcMs + 4 * 3600000);
      const day = omanDate.getDay(); // 0=Sun .. 6=Sat
      const hour = omanDate.getHours();
      const minute = omanDate.getMinutes();

      const isBusinessDay = day >= 0 && day <= 4; // Sun-Thu
      const isBusinessHour = hour >= 9 && hour < 17;
      const h12 = hour % 12 || 12;
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const timeStr = `${h12}:${String(minute).padStart(2, '0')} ${ampm} GST`;

      setStatus({ timeStr, isOpen: isBusinessDay && isBusinessHour });
    };

    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}

export const ContactPage = ({ onNavigateHome }) => {
  const deskStatus = useOmanDeskStatus();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(INQUIRY_MODES[0].id);
  const [priority, setPriority] = useState(PRIORITIES[0].id);
  const [incoterm, setIncoterm] = useState(INCOTERMS[1]);
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [formStep, setFormStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [selectedCard, setSelectedCard] = useState('muscat');
  const [copiedKey, setCopiedKey] = useState(null);

  const activeMode = INQUIRY_MODES.find((m) => m.id === subject) ?? INQUIRY_MODES[0];
  const activeOffice = OFFICE_CARDS.find((o) => o.id === selectedCard) ?? OFFICE_CARDS[0];

  const completedFields = [
    name.trim().length >= 2,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
    message.trim().length >= 5,
  ].filter(Boolean).length;
  const progressPct = Math.max(20, Math.round((completedFields / 3) * 100));

  const handleCopy = (key, value) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleAddChip = (chipText) => {
    setMessage((prev) => {
      if (!prev.trim()) return `Requesting quote/details for: ${chipText}`;
      if (prev.includes(chipText)) return prev;
      return `${prev.trim()}, ${chipText}`;
    });
  };

  const handleNextStep = () => {
    setError(null);
    if (name.trim().length < 2) {
      setError('Please enter your full name before continuing.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address before continuing.');
      return;
    }
    setFormStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setFormStep(1);
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormStep(1);
      setError('Please enter a valid work email address.');
      return;
    }
    if (message.trim().length < 5) {
      setError('Please briefly describe your requirements or destination port.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInquiry({
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: `${subject} [${priority} · ${incoterm}]`,
        quantity: quantity.trim() || undefined,
        message: message.trim(),
      });
      setReceipt(response);
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setQuantity('');
      setMessage('');
      setFormStep(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send inquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex-1 bg-[#F8F4ED]">
      <PageHeroBanner
        titlePrimary="CONTACT"
        titleHighlight="ASMAS TRADING"
        breadcrumbLabel="CONTACT US"
        onNavigateHome={onNavigateHome}
        topBadge={
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold"
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  deskStatus.isOpen ? 'bg-emerald-400' : 'bg-[#E58E54]'
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  deskStatus.isOpen ? 'bg-emerald-400' : 'bg-[#E58E54]'
                }`}
              />
            </span>
            <span className="text-white/90 tabular-nums">
              Muscat Desk: {deskStatus.timeStr || 'GST'} ·{' '}
              <strong className={deskStatus.isOpen ? 'text-emerald-300' : 'text-[#E58E54]'}>
                {deskStatus.isOpen ? 'Open Now' : 'After-Hours (Fast Email Reply)'}
              </strong>
            </span>
          </motion.div>
        }
      />

      {/* 2. Contact Info Card & Smart Inquiry Form */}
      <section className="relative bg-gradient-to-b from-[#F8F4ED] via-[#F4ECE1] to-[#F9F6F1] py-16 sm:py-20 lg:py-24 overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -16, 0], y: [0, 12, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-10 right-0 w-80 h-80 rounded-full bg-[#C87943]/10 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Reach Us At Dark Navy Card with One-Click Copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl bg-gradient-to-br from-[#061D30] via-[#0F172B] to-[#0F172B] text-white p-7 sm:p-9 shadow-[0_24px_56px_rgba(17,42,60,0.28)] border border-white/10 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/8"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#C87943]/22 blur-2xl"
                />

                <div className="relative z-10">
                  <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#E58E54]">
                    REACH US AT
                  </span>
                  <h2 className="mt-2 font-display text-xl sm:text-2xl font-extrabold leading-snug">
                    AMAN SAMPLING MATERIAL AND SUPPLIES TRADING LLC
                  </h2>

                  <div className="mt-4 w-14 h-[2.5px] rounded-full bg-[#C87943]" />

                  <ul className="mt-6 space-y-5 text-sm">
                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-[#E58E54] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="flex-1">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                          Headquarters
                        </span>
                        <span className="text-white/95 font-medium">
                          Muttrah, Muscat, Sultanate of Oman
                        </span>
                        <span className="block text-xs text-white/70 mt-0.5">
                          Central Warehouse: Sohar, Oman
                        </span>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-[#E58E54] flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="flex-1">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                          Call Us Today
                        </span>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums">
                          <a
                            href="tel:+96890598909"
                            className="text-white hover:text-[#E58E54] font-semibold transition-colors"
                          >
                            +968 9059 8909
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy('phone', '+968 9059 8909')}
                            aria-label="Copy phone number"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-[#C87943] text-[10.5px] font-semibold text-white/85 hover:text-white transition-colors cursor-pointer"
                          >
                            {copiedKey === 'phone' ? (
                              <>
                                <Check className="w-3 h-3" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                        <a
                          href="tel:+96895952295"
                          className="inline-block mt-0.5 text-xs text-white/75 hover:text-[#E58E54] tabular-nums transition-colors"
                        >
                          Alt: +968 9595 2295
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-[#E58E54] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="flex-1">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                          Email Operations
                        </span>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href="mailto:omanops@asmastrade.com"
                            className="text-white hover:text-[#E58E54] font-semibold transition-colors"
                          >
                            omanops@asmastrade.com
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy('email', 'omanops@asmastrade.com')}
                            aria-label="Copy email address"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-[#C87943] text-[10.5px] font-semibold text-white/85 hover:text-white transition-colors cursor-pointer"
                          >
                            {copiedKey === 'email' ? (
                              <>
                                <Check className="w-3 h-3" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-[#E58E54] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                          Business Hours
                        </span>
                        <span className="text-white/95 font-medium">
                          Sunday to Thursday: 9:00 AM – 5:00 PM
                        </span>
                        <span className="block text-xs font-semibold text-[#E58E54] mt-0.5">
                          Closed on Friday &amp; Saturday
                        </span>
                      </div>
                    </li>
                  </ul>

                  {/* GCC Region Tags */}
                  <div className="mt-7 pt-6 border-t border-white/12">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-white/65 mb-2.5">
                      Serving GCC Markets
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {GCC_COUNTRIES.map((country) => (
                        <span
                          key={country}
                          className="px-2.5 py-1 rounded-full bg-white/10 border border-white/12 text-xs font-medium text-white/90"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Unique 2-Step Interactive Trading Desk Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="relative bg-white rounded-2xl p-7 sm:p-9 shadow-[0_18px_46px_rgba(25,59,83,0.09)] border border-[#0F172B]/10 overflow-hidden">
                {/* Live Form Completion Progress Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#F4ECE1]">
                  <motion.div
                    animate={{ width: `${receipt ? 100 : progressPct}%` }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-gradient-to-r from-[#0F172B] via-[#C87943] to-[#E58E54]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#C87943]">
                      <span className="w-5 h-[2px] bg-[#C87943] rounded-full" aria-hidden="true" />
                      <span>SMART TRADING DESK FORM</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#061D30]">
                      Request a Quote or Consultation
                    </h2>
                  </div>

                  {/* Step Indicator Pills */}
                  {!receipt && (
                    <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#F8F4ED] border border-[#0F172B]/10 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setFormStep(1)}
                        className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                          formStep === 1 ? 'bg-[#0F172B] text-white' : 'text-[#0F172B]/70'
                        }`}
                      >
                        1. Contact
                      </button>
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                          formStep === 2 ? 'bg-[#C87943] text-white' : 'text-[#0F172B]/70'
                        }`}
                      >
                        2. Specs
                      </button>
                    </div>
                  )}
                </div>

                {receipt ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-7 rounded-2xl bg-[#F8F4ED] border border-[#C87943]/25 p-8 text-center"
                  >
                    <div className="mx-auto w-14 h-14 rounded-full bg-[#0F172B] text-white flex items-center justify-center shadow-md">
                      <CheckCircle2 className="w-7 h-7 text-[#E58E54]" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#061D30]">
                      Thank You — Inquiry Received
                    </h3>
                    <p className="mt-2 text-sm text-[#0F172B]/85 max-w-md mx-auto">
                      {receipt.message}
                    </p>
                    <div className="mt-4 inline-block px-4 py-2 rounded-lg bg-white border border-[#0F172B]/15 font-mono text-xs font-semibold text-[#0F172B] tabular-nums">
                      Reference ID: {receipt.referenceId}
                    </div>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => setReceipt(null)}
                        className="px-6 py-2.5 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6" noValidate>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="alert"
                        className="mb-4 px-4 py-3 rounded-xl bg-[#C87943]/10 border border-[#C87943]/30 text-sm font-medium text-[#9A4A1C]"
                      >
                        {error}
                      </motion.div>
                    )}

                    <AnimatePresence mode="wait">
                      {formStep === 1 ? (
                        <motion.div
                          key="form-step-1"
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 16 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="space-y-4"
                        >
                          {/* Inquiry Mode Tabs */}
                          <div>
                            <span className="block text-xs font-semibold text-[#0F172B] mb-2">
                              Select Department / Inquiry Type
                            </span>
                            <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#F8F4ED] border border-[#0F172B]/10">
                              {INQUIRY_MODES.map((mode) => {
                                const isSelected = subject === mode.id;
                                return (
                                  <button
                                    key={mode.id}
                                    type="button"
                                    onClick={() => setSubject(mode.id)}
                                    className={`relative flex-1 min-w-[130px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                                      isSelected ? 'text-white' : 'text-[#0F172B] hover:text-[#C87943]'
                                    }`}
                                  >
                                    {isSelected && (
                                      <motion.span
                                        layoutId="contactModePill"
                                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                        className="absolute inset-0 rounded-xl bg-[#0F172B] shadow-xs"
                                      />
                                    )}
                                    <span className="relative z-10">{mode.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="cp-name" className="block text-xs font-semibold text-[#0F172B] mb-1.5">
                                Full Name *
                              </label>
                              <div className="relative group">
                                <User className="w-4 h-4 text-[#294F6B]/60 group-focus-within:text-[#C87943] absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors" />
                                <input
                                  id="cp-name"
                                  type="text"
                                  required
                                  value={name}
                                  onChange={(e) => setName(e.target.value)}
                                  placeholder="Ahmed Al-Balushi"
                                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#0F172B]/18 bg-[#F8F4ED] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#C87943] focus:bg-white transition-colors"
                                />
                              </div>
                            </div>

                            <div>
                              <label htmlFor="cp-company" className="block text-xs font-semibold text-[#0F172B] mb-1.5">
                                Company / Refinery / Agency
                              </label>
                              <div className="relative group">
                                <Building2 className="w-4 h-4 text-[#294F6B]/60 group-focus-within:text-[#C87943] absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors" />
                                <input
                                  id="cp-company"
                                  type="text"
                                  value={company}
                                  onChange={(e) => setCompany(e.target.value)}
                                  placeholder="Oman Inspection Services"
                                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#0F172B]/18 bg-[#F8F4ED] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#C87943] focus:bg-white transition-colors"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="cp-email" className="block text-xs font-semibold text-[#0F172B] mb-1.5">
                                Work Email *
                              </label>
                              <div className="relative group">
                                <Mail className="w-4 h-4 text-[#294F6B]/60 group-focus-within:text-[#C87943] absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors" />
                                <input
                                  id="cp-email"
                                  type="email"
                                  required
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  placeholder="procurement@company.om"
                                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#0F172B]/18 bg-[#F8F4ED] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#C87943] focus:bg-white transition-colors"
                                />
                              </div>
                            </div>

                            <div>
                              <label htmlFor="cp-phone" className="block text-xs font-semibold text-[#0F172B] mb-1.5">
                                Phone / WhatsApp
                              </label>
                              <div className="relative group">
                                <Phone className="w-4 h-4 text-[#294F6B]/60 group-focus-within:text-[#C87943] absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors" />
                                <input
                                  id="cp-phone"
                                  type="tel"
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value)}
                                  placeholder="+968 9059 8909"
                                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#0F172B]/18 bg-[#F8F4ED] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#C87943] focus:bg-white transition-colors"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Priority Level Selector */}
                          <div>
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172B] mb-2">
                              <ShieldAlert className="w-3.5 h-3.5 text-[#C87943]" />
                              Dispatch Priority
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              {PRIORITIES.map((p) => {
                                const isActive = priority === p.id;
                                return (
                                  <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setPriority(p.id)}
                                    className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                                      isActive
                                        ? 'bg-[#0F172B] border-[#0F172B] text-white shadow-sm'
                                        : 'bg-[#F8F4ED] border-[#0F172B]/14 text-[#0F172B] hover:border-[#C87943]'
                                    }`}
                                  >
                                    <div className="text-xs font-bold">{p.label}</div>
                                    <div
                                      className={`text-[11px] ${
                                        isActive ? 'text-[#E58E54]' : 'text-[#294F6B]/75'
                                      }`}
                                    >
                                      {p.note}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="pt-2 flex justify-end">
                            <motion.button
                              type="button"
                              onClick={handleNextStep}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer group"
                            >
                              <span>Next: Sampling &amp; Port Specs</span>
                              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </motion.button>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="form-step-2"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="space-y-4"
                        >
                          {/* Incoterm / Delivery Preference Chips */}
                          <div>
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172B] mb-2">
                              <PackageCheck className="w-3.5 h-3.5 text-[#C87943]" />
                              Preferred Delivery / Incoterm
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {INCOTERMS.map((term) => {
                                const isActive = incoterm === term;
                                return (
                                  <button
                                    key={term}
                                    type="button"
                                    onClick={() => setIncoterm(term)}
                                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                                      isActive
                                        ? 'bg-[#0F172B] text-white shadow-xs'
                                        : 'bg-[#F8F4ED] text-[#0F172B] border border-[#0F172B]/12 hover:border-[#C87943]'
                                    }`}
                                  >
                                    {term}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Smart Quick-Fill Chips */}
                          <div>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#294F6B] mb-2">
                              <Sparkles className="w-3.5 h-3.5 text-[#C87943]" aria-hidden="true" />
                              Quick-add {activeMode.label} items:
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {activeMode.chips.map((chip) => (
                                <button
                                  key={chip}
                                  type="button"
                                  onClick={() => handleAddChip(chip)}
                                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F4ECE1]/75 hover:bg-[#C87943] text-[#0F172B] hover:text-white border border-[#0F172B]/12 text-xs font-medium transition-colors cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                  <span>{chip}</span>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label htmlFor="cp-qty" className="block text-xs font-semibold text-[#0F172B] mb-1.5">
                              Estimated Quantity / Destination Port
                            </label>
                            <input
                              id="cp-qty"
                              type="text"
                              value={quantity}
                              onChange={(e) => setQuantity(e.target.value)}
                              placeholder="e.g., 100 Cans — Port of Sohar, Oman"
                              className="w-full px-4 py-2.5 rounded-xl border border-[#0F172B]/18 bg-[#F8F4ED] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#C87943] focus:bg-white transition-colors"
                            />
                          </div>

                          <div>
                            <label htmlFor="cp-msg" className="block text-xs font-semibold text-[#0F172B] mb-1.5">
                              Message &amp; Specifications *
                            </label>
                            <textarea
                              id="cp-msg"
                              rows={4}
                              required
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              placeholder="Click any quick-add chip above or enter bottle/can sizes, IATA packaging needs, or freight schedule..."
                              className="w-full px-4 py-2.5 rounded-xl border border-[#0F172B]/18 bg-[#F8F4ED] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#C87943] focus:bg-white transition-colors resize-none"
                            />
                          </div>

                          {/* Live Request Summary Pill */}
                          <div className="rounded-xl bg-[#F8F4ED] border border-[#0F172B]/10 px-4 py-2.5 flex flex-wrap items-center gap-2 text-xs text-[#0F172B]">
                            <FileText className="w-3.5 h-3.5 text-[#C87943] shrink-0" />
                            <span className="font-semibold">Summary:</span>
                            <span className="px-2 py-0.5 rounded bg-white border border-[#0F172B]/10 font-medium">
                              {activeMode.label}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-white border border-[#0F172B]/10 font-medium">
                              {priority}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-white border border-[#0F172B]/10 font-medium">
                              {incoterm}
                            </span>
                          </div>

                          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setFormStep(1)}
                              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0F172B]/20 text-sm font-semibold text-[#0F172B] hover:bg-[#F8F4ED] transition-colors cursor-pointer"
                            >
                              <ArrowLeft className="w-4 h-4" />
                              <span>Back</span>
                            </button>

                            <motion.button
                              type="submit"
                              disabled={submitting}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-[#C87943] to-[#D6783D] hover:from-[#B25C27] hover:to-[#C87943] disabled:opacity-65 text-white text-sm font-semibold shadow-[0_8px_22px_rgba(196,106,50,0.3)] transition-all cursor-pointer group"
                            >
                              {submitting ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  <span>Sending Request...</span>
                                </>
                              ) : (
                                <>
                                  <Send className="w-4 h-4" />
                                  <span>Send Message</span>
                                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </>
                              )}
                            </motion.button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Regional Hubs & Live Route Map */}
      <section className="relative bg-gradient-to-b from-[#E7EEF4] via-[#EFF4F8] to-[#E6EDF3] py-16 sm:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {OFFICE_CARDS.map((office, idx) => {
                  const Icon = office.icon;
                  const isActive = selectedCard === office.id;
                  return (
                    <motion.article
                      key={office.id}
                      onClick={() => setSelectedCard(office.id)}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      whileHover={{ y: -5 }}
                      className={`group card-border-shell cursor-pointer ${
                        isActive ? 'is-active' : 'shadow-sm'
                      }`}
                    >
                      <div className="relative z-10 h-full bg-white rounded-[14px] p-5 flex flex-col">
                        <div className="w-10 h-10 rounded-xl bg-[#F8F4ED] border border-[#C87943]/25 text-[#C87943] flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 font-display text-base font-bold text-[#0F172B]">
                          {office.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#C87943]">
                          {office.subtitle}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#0F172B]/75">
                          {office.detail}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Live Selected Hub Telemetry Bar */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeOffice.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl bg-[#0F172B] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-4 shadow-md"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#E58E54]">
                      Selected Hub
                    </span>
                    <div className="font-display text-sm sm:text-base font-bold">
                      {activeOffice.title} — {activeOffice.subtitle}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="px-3 py-1 rounded-full bg-white/10 font-mono tabular-nums text-white/90">
                      {activeOffice.coords}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#C87943] font-semibold text-white">
                      {activeOffice.sla}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 rounded-2xl bg-white/80 backdrop-blur-sm border border-[#0F172B]/10 p-4 shadow-sm"
            >
              <WorldMapSvg
                showRoutes={true}
                dotColor="#0F172B"
                opacity={0.24}
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
