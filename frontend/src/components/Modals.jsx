import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Package,
  Phone,
  Plus,
  Send,
  ShieldCheck,
  Star,
  Truck,
  User,
  X,
} from 'lucide-react';
import { useQuoteCart } from '../context/QuoteCartContext.jsx';
import { ASSET_IMAGES } from '../data/catalog.js';
import { submitInquiry } from '../services/api.js';
import { SafeImage } from './SafeImage.jsx';

/* ============================================================================
   Shared Accessible Modal Wrapper
   ============================================================================ */
const ModalShell = ({
  open,
  onClose,
  title,
  maxWidthClass = 'max-w-2xl',
  hideClose = false,
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#061D30]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-[0_24px_60px_rgba(17,42,60,0.3)] border border-[#0F172B]/12`}
          >
            {!hideClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${title}`}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#F1F3F4] hover:bg-[#0F172B] text-[#0F172B] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943]"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
   1. Product Detail Modal
   ============================================================================ */
export const ProductDetailModal = ({
  product,
  onClose,
  onRequestQuote,
}) => {
  return (
    <ModalShell
      open={Boolean(product)}
      onClose={onClose}
      title={product?.name || 'Product Details'}
      maxWidthClass="max-w-3xl"
    >
      {product && (
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
            {/* Image Column */}
            <div className="md:col-span-5 bg-[#F8F4ED] rounded-xl p-5 border border-[#0F172B]/8 flex items-center justify-center aspect-[4/3]">
              <SafeImage
                src={product.image}
                alt={product.name}
                loading="eager"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Info Column */}
            <div className="md:col-span-7 pr-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#294F6B] font-medium">
                <span>{product.categoryName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{product.sku}</span>
                <span aria-hidden="true">·</span>
                <span>{product.certification}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-extrabold text-[#0F172B]">
                {product.name}
              </h3>

              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-[#C87943]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-[#C87943] text-[#C87943]'
                          : 'fill-[#C87943]/30 text-[#C87943]/50'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#0F172B] tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-xs text-[#0F172B]/60 tabular-nums">
                  ({product.reviewCount} verified orders)
                </span>
              </div>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#0F172B]/85">
                {product.fullDescription}
              </p>

              {/* Commercial Terms */}
              <div className="mt-5 grid grid-cols-2 gap-3 py-3.5 px-4 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/10 text-sm">
                <div>
                  <span className="block text-xs text-[#294F6B]">Minimum Order</span>
                  <span className="font-semibold text-[#0F172B] tabular-nums">{product.moq}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#294F6B]">Dispatch Lead Time</span>
                  <span className="font-semibold text-[#0F172B] tabular-nums">{product.leadTime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="mt-7 pt-6 border-t border-[#0F172B]/10">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0F172B]">
              Technical Specifications
            </h4>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 px-4 py-2.5 rounded-lg bg-[#F1F3F4]/60 text-sm"
                >
                  <span className="text-[#294F6B] font-medium">{spec.label}</span>
                  <span className="font-semibold text-[#0F172B] text-right tabular-nums">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <ProductModalQuoteActions
            product={product}
            onClose={onClose}
            onRequestQuote={onRequestQuote}
          />
        </div>
      )}
    </ModalShell>
  );
};

const ProductModalQuoteActions = ({ product, onClose, onRequestQuote }) => {
  const { addItem, openDrawer } = useQuoteCart();

  return (
    <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
      <button
        type="button"
        onClick={onClose}
        className="px-5 py-2.5 rounded-full border border-[#0F172B]/25 text-[#0F172B] hover:bg-[#F1F3F4] text-sm font-semibold transition-colors cursor-pointer"
      >
        Close
      </button>
      <button
        type="button"
        onClick={() => {
          addItem(product, 1);
          onClose();
          openDrawer();
        }}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F172B] hover:bg-[#193B53] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Add to Quote Basket</span>
      </button>
      <button
        type="button"
        onClick={() => onRequestQuote(product)}
        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C87943] hover:bg-[#AA5927] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
      >
        <span>Request Quote for This Product</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

/* ============================================================================
   2. Quote & Contact Enquiry Modal
   ============================================================================ */
const INQUIRY_COUNTRIES = [
  'Oman',
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Kuwait',
  'Bahrain',
  'Other',
];

export const QuoteContactModal = ({
  open,
  initialProduct,
  mode,
  onClose,
}) => {
  const [inquiryTab, setInquiryTab] = useState('product');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Oman');
  const [quantity, setQuantity] = useState('1');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (open) {
      setError(null);
      setReceipt(null);
      setInquiryTab(initialProduct ? 'product' : mode === 'contact' ? 'general' : 'product');
      setQuantity('1');
      setSubject('');
      setMessage('');
    }
  }, [open, initialProduct, mode]);

  const isProductTab = inquiryTab === 'product';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().length < 5) {
      setError('Please enter your phone / WhatsApp number.');
      return;
    }
    if (message.trim().length < 5) {
      setError('Please provide details about your requirements.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInquiry({
        type: isProductTab ? 'product' : 'random',
        productId: isProductTab ? initialProduct?.id : undefined,
        productName: isProductTab ? initialProduct?.name : undefined,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country,
        quantity: isProductTab ? quantity.trim() || '1' : undefined,
        subject: isProductTab
          ? initialProduct
            ? `Quote Request: ${initialProduct.name}`
            : 'Product Inquiry'
          : subject.trim() || 'General Inquiry',
        message: message.trim(),
      });
      setReceipt(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send inquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={isProductTab ? 'Product Inquiry' : 'General Inquiry / Request'}
      maxWidthClass="max-w-xl"
      hideClose
    >
      {/* Navy Gradient Header */}
      <div className="bg-gradient-to-r from-[#0F4C81] to-[#173A5E] px-6 py-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-2.5">
          <MessageSquare className="w-5 h-5 text-[#C9A76A]" />
          <h3 className="font-display text-lg font-bold tracking-tight">
            {isProductTab ? 'Product Inquiry' : 'General Inquiry / Request'}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry modal"
          className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-6 sm:p-7">
        <p className="text-sm text-[#0F172B]/70">
          Fill out the form below. We will send an email &amp; connect via WhatsApp immediately.
        </p>

        {/* 2-Tab Pill Switcher */}
        <div className="mt-4 p-1 rounded-full bg-[#F1F5F9] border border-[#0F172B]/8 grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => {
              setInquiryTab('product');
              setError(null);
            }}
            className={`py-2 px-4 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              isProductTab
                ? 'bg-[#0F4C81] text-white shadow-sm'
                : 'text-[#0F172B]/70 hover:text-[#0F172B]'
            }`}
          >
            Product Inquiry
          </button>
          <button
            type="button"
            onClick={() => {
              setInquiryTab('general');
              setError(null);
            }}
            className={`py-2 px-4 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              !isProductTab
                ? 'bg-[#0F4C81] text-white shadow-sm'
                : 'text-[#0F172B]/70 hover:text-[#0F172B]'
            }`}
          >
            General Inquiry
          </button>
        </div>

        {receipt ? (
          <div className="mt-6 rounded-2xl bg-[#F8F4ED] border border-[#0F172B]/12 p-6 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#0F4C81] text-white flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="mt-4 font-display text-lg font-bold text-[#0F172B]">
              Inquiry Received
            </h4>
            <p className="mt-1.5 text-sm text-[#0F172B]/80">{receipt.message}</p>
            <div className="mt-4 inline-block px-4 py-2 rounded-lg bg-white border border-[#0F172B]/12 font-mono text-xs font-semibold text-[#0F172B] tabular-nums">
              Reference ID: {receipt.referenceId}
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {receipt.whatsappUrl && (
                <a
                  href={receipt.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Open WhatsApp
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#0F172B] hover:bg-[#294F6B] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="px-4 py-3 rounded-xl bg-[#C87943]/10 border border-[#C87943]/30 text-sm font-medium text-[#9A4A1C]"
              >
                {error}
              </div>
            )}

            {/* Selected Product Preview Card (Product Inquiry tab) */}
            {isProductTab && initialProduct && (
              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FDFBF7] border border-[#C9A76A]/35">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#0F172B]/10 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                  <SafeImage
                    src={initialProduct.image}
                    alt={initialProduct.name}
                    fallbackLabel={initialProduct.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C9A76A]">
                    Selected Product
                  </p>
                  <p className="text-sm font-bold text-[#0F4C81] truncate">
                    {initialProduct.name}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="inq-name" className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F4C81] mb-1.5">
                  <User className="w-3.5 h-3.5" />
                  Your Full Name *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Salim Al-Busaidi"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label htmlFor="inq-email" className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F4C81] mb-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  Email Address *
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. user@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="inq-phone" className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F4C81] mb-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="inq-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +968 9059 8909"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label htmlFor="inq-country" className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F4C81] mb-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  Select Country
                </label>
                <select
                  id="inq-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                >
                  {INQUIRY_COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {isProductTab ? (
              <div>
                <label htmlFor="inq-qty" className="block text-[11px] font-bold uppercase tracking-wider text-[#0F4C81] mb-1.5">
                  Quantity Needed
                </label>
                <input
                  id="inq-qty"
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="1"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                />
              </div>
            ) : (
              <div>
                <label htmlFor="inq-subject" className="block text-[11px] font-bold uppercase tracking-wider text-[#0F4C81] mb-1.5">
                  Subject
                </label>
                <input
                  id="inq-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Customs Clearance / Freight Service"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                />
              </div>
            )}

            <div>
              <label htmlFor="inq-msg" className="block text-[11px] font-bold uppercase tracking-wider text-[#0F4C81] mb-1.5">
                Message / Special Requirements *
              </label>
              <textarea
                id="inq-msg"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Provide details about your requirements..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] placeholder:text-[#0F172B]/40 focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#0F4C81] hover:bg-[#0B3A63] disabled:opacity-65 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_10px_24px_rgba(15,76,129,0.28)] transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry (WhatsApp &amp; Email)</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </ModalShell>
  );
};

/* ============================================================================
   3. Industrial Gallery Modal
   ============================================================================ */
const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Maritime Container Terminal Operations',
    category: 'Logistics',
    image: ASSET_IMAGES.heroShip,
  },
  {
    id: 'gal-2',
    title: 'Intermodal Road & Air Freight Network',
    category: 'Logistics',
    image: ASSET_IMAGES.logisticsFreight,
  },
  {
    id: 'gal-3',
    title: '316L Stainless Air Sampling Cage',
    category: 'Supplies',
    image: ASSET_IMAGES.airSampling,
  },
  {
    id: 'gal-4',
    title: 'UN Certified Tedlar Sampling Bags',
    category: 'Supplies',
    image: ASSET_IMAGES.samplingBags,
  },
  {
    id: 'gal-5',
    title: 'Industrial Water Filter Housings',
    category: 'Supplies',
    image: ASSET_IMAGES.waterFilters,
  },
  {
    id: 'gal-6',
    title: 'EN388 Chemical-Resistant Nitrile PPE',
    category: 'Supplies',
    image: ASSET_IMAGES.safetyGloves,
  },
];

export const GalleryModal = ({ open, onClose }) => {
  const [filter, setFilter] = useState('All');

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <ModalShell open={open} onClose={onClose} title="ASMAS Operations & Product Gallery" maxWidthClass="max-w-4xl">
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pr-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C87943]">
              Visual Showcase
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0F172B]">
              Supplies &amp; Global Freight Gallery
            </h3>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F1F3F4]">
            {['All', 'Supplies', 'Logistics'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  filter === tab
                    ? 'bg-[#0F172B] text-white shadow-xs'
                    : 'text-[#0F172B]/75 hover:text-[#0F172B]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="rounded-xl overflow-hidden border border-[#0F172B]/10 bg-[#F8F4ED] group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                    item.category === 'Supplies' ? 'object-contain p-3' : 'object-cover'
                  }`}
                />
              </div>
              <figcaption className="px-4 py-3 text-sm font-semibold text-[#0F172B] flex items-center justify-between gap-2">
                <span className="truncate">{item.title}</span>
                <span className="text-xs font-medium text-[#294F6B] shrink-0">{item.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </ModalShell>
  );
};

/* ============================================================================
   4. Company / Logistics / Legal Information Modal
   ============================================================================ */
export const InfoModal = ({ topic, onClose, onOpenQuote }) => {
  const contentMap = {
    about: {
      eyebrow: 'About ASMAS Trading LLC',
      title: 'Aman Sampling Material and Supplies Trading LLC',
      icon: ShieldCheck,
      paragraphs: [
        'Headquartered in Muttrah, Muscat, Sultanate of Oman with a central warehouse in Sohar, ASMAS Trading LLC is a recognized independent supplier of hydrocarbon and chemical sampling containers, oil measurement tools, Draeger lab safety gear, and dangerous goods packaging.',
        'We serve oil refineries, petrochemical terminals, and third-party inspection agencies across Oman, UAE, Qatar, Saudi Arabia, Kuwait, and Bahrain with verified ISO & IATA compliance.',
      ],
      highlights: [
        'IATA-approved cans, Boston round glass bottles, and UN 4G/4GV dangerous goods packaging',
        'Oil measurement & TOSIN transformer oil sampling kits for refineries and utilities',
        'Muscat trading desk open Sunday–Thursday, 9:00 AM – 5:00 PM GST',
      ],
    },
    logistics: {
      eyebrow: 'ASMAS Logistics, Warehousing & Customs',
      title: 'GCC Freight, Sohar Storage & Hazardous Clearance',
      icon: Truck,
      paragraphs: [
        'Beyond sampling supplies, ASMAS Trading operates air, sea, and land freight forwarding (FCL/LCL), container handling & leasing, and temperature-controlled warehousing in Sohar, Oman.',
        'Our customs clearance specialists manage import/export documentation and hazardous shipment clearance across GCC ports alongside third-party export-import services.',
      ],
      highlights: [
        'Central weatherproof & temperature-controlled warehouse in Sohar, Oman',
        'Expert hazardous cargo & sample customs clearance across GCC ports',
        'Turnkey third-party export-import and multimodal freight forwarding',
      ],
    },
    privacy: {
      eyebrow: 'Legal Notice',
      title: 'Privacy Policy',
      icon: Package,
      paragraphs: [
        'ASMAS Trading LLC collects business contact information strictly to process product quotations, shipping documentation, and customer service correspondence.',
        'Submitted inquiry details are never sold or shared with third-party marketing brokers. For data update or deletion inquiries, contact omanops@asmastrade.com.',
      ],
      highlights: [
        'Business contact details used exclusively for order and quote fulfillment',
        'Commercial correspondence handled under strict confidentiality',
      ],
    },
    terms: {
      eyebrow: 'Legal Notice',
      title: 'Terms & Conditions',
      icon: MapPin,
      paragraphs: [
        'All commercial quotations issued by ASMAS Trading LLC specify applicable Incoterms, minimum order quantities, and estimated dispatch windows at the time of offer.',
        'Product specifications and certifications are verified prior to shipment; technical data sheets and compliance certificates are available upon request with every order.',
      ],
      highlights: [
        'Standard commercial Incoterms (EXW, FOB, CIF, DDP) quoted on request',
        'All goods inspected prior to international export handover',
      ],
    },
  };

  const active = topic ? contentMap[topic] : null;
  const Icon = active?.icon ?? ShieldCheck;

  return (
    <ModalShell
      open={Boolean(active)}
      onClose={onClose}
      title={active?.title || 'Information'}
      maxWidthClass="max-w-xl"
    >
      {active && (
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 pr-10">
            <div className="w-11 h-11 rounded-xl bg-[#0F172B] text-white flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C87943]">
                {active.eyebrow}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172B]">
                {active.title}
              </h3>
            </div>
          </div>

          <div className="mt-5 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[#0F172B]/85">
            {active.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <ul className="mt-5 space-y-2.5 border-t border-[#0F172B]/10 pt-5">
            {active.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F172B]">
                <CheckCircle2 className="w-4 h-4 text-[#C87943] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#0F172B]/20 text-sm font-semibold text-[#0F172B] hover:bg-[#F1F3F4] transition-colors cursor-pointer"
            >
              Close
            </button>
            {(topic === 'about' || topic === 'logistics') && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenQuote();
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C87943] hover:bg-[#AA5927] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </ModalShell>
  );
};
