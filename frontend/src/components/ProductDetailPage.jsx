import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  Send,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { useQuoteCart } from '../context/QuoteCartContext.jsx';
import { submitInquiry } from '../services/api.js';
import { SafeImage } from './SafeImage.jsx';

const GCC_COUNTRIES = [
  'Oman',
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Kuwait',
  'Bahrain',
  'Other',
];

export const ProductDetailPage = ({
  product,
  allProducts = [],
  onNavigateHome,
  onNavigateProducts,
  onSelectCategory,
  onViewProduct,
  onOpenInquiryModal,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState('10');
  const [country, setCountry] = useState('Oman');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const { addItem, getItemQuantity, openDrawer } = useQuoteCart();

  useEffect(() => {
    setError(null);
    setReceipt(null);
    setQuantity('10');
    setNotes('');
  }, [product?.id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = allProducts.filter(
      (item) =>
        item.id !== product.id &&
        (item.categoryId === product.categoryId ||
          item.categoryName === product.categoryName),
    );
    if (sameCategory.length >= 3) return sameCategory.slice(0, 3);
    const others = allProducts.filter(
      (item) =>
        item.id !== product.id &&
        !sameCategory.some((rel) => rel.id === item.id),
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [allProducts, product]);

  if (!product) return null;

  const whatsappDirectUrl = `https://api.whatsapp.com/send?phone=96890598909&text=${encodeURIComponent(
    `Hello ASMAS Trading, I would like a quote for: ${product.name}`,
  )}`;

  const handleDirectSubmit = async (e) => {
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
      setError('Please enter a valid phone / WhatsApp number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInquiry({
        type: 'product',
        productId: product.id,
        productName: product.name,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country,
        quantity: quantity.trim() || '10',
        subject: `Quote Request: ${product.name}`,
        message:
          notes.trim() ||
          `Direct procurement quote request for ${product.name} (Qty: ${quantity.trim() || '10'}).`,
      });
      setReceipt(response);
      if (response.whatsappUrl) {
        window.open(response.whatsappUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to submit inquiry right now.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex-1 bg-[#F8F4ED] pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#0F172B]/65"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[#0F4C81] font-medium transition-colors cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#0F172B]/40" />
          <button
            type="button"
            onClick={onNavigateProducts}
            className="hover:text-[#0F4C81] font-medium transition-colors cursor-pointer"
          >
            Products
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#0F172B]/40" />
          <button
            type="button"
            onClick={() => onSelectCategory(product.categoryId)}
            className="hover:text-[#0F4C81] font-medium text-[#C87943] transition-colors cursor-pointer"
          >
            {product.categoryName}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#0F172B]/40" />
          <span className="font-semibold text-[#0F172B]">{product.name}</span>
        </nav>

        {/* Main Product Card */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_14px_40px_rgba(15,23,43,0.08)] border border-[#0F172B]/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Product Image + Badges */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[340px] aspect-square rounded-2xl bg-[#F8F4ED]/60 border border-[#0F172B]/8 p-6 flex items-center justify-center overflow-hidden shadow-inner">
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  fallbackLabel={product.name}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F1FA] text-[#0F4C81] text-[11px] font-bold uppercase tracking-wider">
                  <Tag className="w-3 h-3" />
                  {product.categoryName}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF5E8] border border-[#C87943]/25 text-[#AA5927] text-[11px] font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {product.certification || 'UN Approved Packaging'}
                </span>
              </div>
            </div>

            {/* Product Details */}
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C87943]">
                OFFICIAL PRODUCT · GCC SUPPLIER
              </p>
              <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold text-[#0F172B] tracking-tight">
                {product.name}
              </h1>

              {/* Description Box */}
              <div className="mt-6 rounded-2xl bg-[#F8FAFC] border border-[#0F172B]/8 p-5">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F4C81]">
                  <FileText className="w-3.5 h-3.5" />
                  Product Description
                </p>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#0F172B]/80">
                  {product.fullDescription || product.shortDescription}
                </p>

                {Array.isArray(product.specs) && product.specs.length > 0 && (
                  <dl className="mt-4 pt-4 border-t border-[#0F172B]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {product.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="font-semibold text-[#0F172B]/55 uppercase tracking-wider text-[10px]">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[#0F172B]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    addItem(product, Math.max(1, parseInt(quantity, 10) || 1));
                    openDrawer();
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#C87943] to-[#D6783D] hover:from-[#B25C27] hover:to-[#C87943] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_10px_24px_rgba(196,106,50,0.28)] transition-all cursor-pointer"
                >
                  {getItemQuantity(product.id) > 0 ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Quote ({getItemQuantity(product.id)})</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Add to Quote Basket</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenInquiryModal(product)}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0F4C81] hover:bg-[#0B3A63] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_10px_24px_rgba(15,76,129,0.28)] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Inquire Now for Quote
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_10px_24px_rgba(37,211,102,0.28)] transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Direct Procurement Inline Form Card */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 shadow-[0_14px_40px_rgba(15,23,43,0.08)] border border-[#0F172B]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C87943]">
                Direct Procurement
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172B] leading-tight">
                Request a Custom Quote for {product.name}
              </h2>
              <p className="mt-3 text-sm text-[#0F172B]/70 leading-relaxed">
                Fill out your details below and our sales engineering team in Oman will respond with wholesale pricing &amp; delivery timelines within 2 hours.
              </p>

              <div className="mt-6 rounded-2xl bg-[#F8FAFC] border border-[#0F172B]/8 p-4 space-y-2 text-xs text-[#0F172B]/80">
                <p className="flex items-center gap-2 font-bold text-[#0F4C81]">
                  <Phone className="w-3.5 h-3.5" />
                  Urgent Sales Hotline: +968 9059 8909
                </p>
                <p className="flex items-center gap-2 text-[#0F172B]/70">
                  <Mail className="w-3.5 h-3.5 text-[#C87943]" />
                  Email: omanops@asmastrade.com
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              {receipt ? (
                <div className="rounded-2xl bg-[#F8F4ED] border border-[#0F172B]/12 p-6 text-center">
                  <div className="mx-auto w-11 h-11 rounded-full bg-[#0F4C81] text-white flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#0F172B]">
                    Quote Request Submitted
                  </h3>
                  <p className="mt-1 text-sm text-[#0F172B]/75">
                    {receipt.message}
                  </p>
                  <div className="mt-3 inline-block px-3.5 py-1.5 rounded-lg bg-white border border-[#0F172B]/10 font-mono text-xs font-semibold text-[#0F172B]">
                    Reference ID: {receipt.referenceId}
                  </div>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    {receipt.whatsappUrl && (
                      <a
                        href={receipt.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Open WhatsApp
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="px-5 py-2.5 rounded-full bg-[#0F172B] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleDirectSubmit} className="space-y-4" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="px-4 py-2.5 rounded-xl bg-[#C87943]/10 border border-[#C87943]/30 text-xs sm:text-sm font-medium text-[#9A4A1C]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0F172B]/75 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0F172B]/75 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0F172B]/75 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+968 9000 0000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0F172B]/75 mb-1.5">
                        Quantity *
                      </label>
                      <input
                        type="text"
                        required
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="10"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0F172B]/75 mb-1.5">
                        Country
                      </label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors"
                      >
                        {GCC_COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#0F172B]/75 mb-1.5">
                      Additional Notes / Requirements
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Specify delivery destination or custom specs..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172B]/15 bg-[#F8FAFC] text-sm text-[#0F172B] focus:outline-none focus:border-[#0F4C81] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 rounded-full bg-[#0F4C81] hover:bg-[#0B3A63] disabled:opacity-60 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_10px_24px_rgba(15,76,129,0.25)] transition-all cursor-pointer"
                  >
                    {submitting
                      ? 'Submitting Inquiry...'
                      : 'Send Inquiry & Launch WhatsApp'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="space-y-5">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172B]">
              Related Products in {product.categoryName}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <article
                  key={rel.id}
                  onClick={() => onViewProduct(rel)}
                  className="bg-white rounded-2xl p-5 shadow-[0_10px_28px_rgba(15,23,43,0.06)] border border-[#0F172B]/10 hover:shadow-[0_16px_36px_rgba(15,23,43,0.12)] transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="aspect-[4/3] w-full rounded-xl bg-[#F8F4ED]/60 border border-[#0F172B]/8 p-4 flex items-center justify-center overflow-hidden">
                      <SafeImage
                        src={rel.image}
                        alt={rel.name}
                        loading="lazy"
                        fallbackLabel={rel.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-[#0F172B] line-clamp-1">
                      {rel.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#0F172B]/65 line-clamp-2">
                      {rel.shortDescription}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewProduct(rel);
                    }}
                    className="mt-4 w-full py-2.5 px-4 rounded-xl bg-[#EEF4FB] hover:bg-[#0F4C81] text-[#0F4C81] hover:text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    View Product Details Page
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
