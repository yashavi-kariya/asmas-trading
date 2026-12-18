import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  ClipboardList,
  Loader2,
  MessageCircle,
  Minus,
  Package,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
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

export const QuoteCartDrawer = ({ onBrowseProducts }) => {
  const {
    items,
    drawerOpen,
    totalItemsCount,
    totalUnitsCount,
    updateQuantity,
    updateItemNotes,
    removeItem,
    clearCart,
    closeDrawer,
  } = useQuoteCart();

  const [step, setStep] = useState('list'); // 'list' | 'form' | 'receipt'
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Oman');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [expandedNotes, setExpandedNotes] = useState({});

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  useEffect(() => {
    if (drawerOpen) {
      setError(null);
      if (step === 'receipt' && items.length > 0) {
        setStep('list');
        setReceipt(null);
      }
    }
  }, [drawerOpen, items.length, step]);

  const handleSubmitRfq = async (e) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError('Your quote basket is empty.');
      return;
    }
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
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
        items: items.map((item) => ({
          productId: item.id,
          productName: item.name,
          sku: item.sku,
          quantity: item.quantity,
          notes: item.notes,
        })),
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country,
        subject: `Multi-Item RFQ (${items.length} Products)`,
        message:
          message.trim() ||
          `Multi-item quotation request for ${items.length} product(s) (${totalUnitsCount} total units).`,
      });

      setReceipt({
        ...response,
        submittedCount: items.length,
        submittedUnits: totalUnitsCount,
      });
      clearCart();
      setStep('receipt');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to submit RFQ right now.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quote Request Basket"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#061D30]/60 backdrop-blur-xs"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 w-full max-w-md sm:max-w-lg h-full bg-[#F8F4ED] shadow-2xl border-l border-[#0F172B]/12 flex flex-col"
          >
            {/* Drawer Header */}
            <div className="px-5 py-4 bg-[#061D30] text-white flex items-center justify-between border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C87943]/20 border border-[#C87943]/40 flex items-center justify-center text-[#E58E54]">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-extrabold tracking-wide uppercase">
                    Quote Basket (RFQ)
                  </h2>
                  <p className="text-[11px] text-white/70 tabular-nums">
                    {totalItemsCount === 0
                      ? 'No items added yet'
                      : `${totalItemsCount} product${totalItemsCount > 1 ? 's' : ''} · ${totalUnitsCount} total units`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close quote basket"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C87943] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {step === 'receipt' && receipt ? (
                <div className="bg-white rounded-2xl p-6 border border-[#0F172B]/10 shadow-sm text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C87943]">
                      Multi-Item RFQ Received
                    </p>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-[#0F172B]">
                      Reference: {receipt.referenceId}
                    </h3>
                    <p className="mt-2 text-xs text-[#0F172B]/75 leading-relaxed">
                      Your combined quotation request for{' '}
                      <strong>{receipt.submittedCount}</strong> product(s) (
                      <strong>{receipt.submittedUnits}</strong> total units) has
                      been logged. Our Oman sales engineering desk will respond
                      shortly.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col gap-2.5">
                    {receipt.whatsappUrl && (
                      <a
                        href={receipt.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send Summary via WhatsApp
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setStep('list');
                        setReceipt(null);
                        closeDrawer();
                      }}
                      className="w-full px-5 py-2.5 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#0F172B]/10 shadow-sm flex items-center justify-center text-[#294F6B] mb-4">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172B]">
                    Your Quote Basket is Empty
                  </h3>
                  <p className="mt-1.5 text-xs text-[#0F172B]/70 max-w-xs leading-relaxed">
                    Add multiple sampling bottles, cans, gauging tools, or UN
                    packaging items to request a single combined quotation.
                  </p>
                  {onBrowseProducts && (
                    <button
                      type="button"
                      onClick={() => {
                        closeDrawer();
                        onBrowseProducts();
                      }}
                      className="mt-5 px-6 py-2.5 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Browse Catalog
                    </button>
                  )}
                </div>
              ) : step === 'list' ? (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#294F6B]">
                      Selected Line Items
                    </span>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-[11px] font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {items.map((item) => {
                    const showNoteInput = Boolean(expandedNotes[item.id] || item.notes);
                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl p-3.5 border border-[#0F172B]/10 shadow-xs hover:border-[#C87943]/40 transition-colors space-y-2.5"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-14 h-14 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/8 p-1.5 flex items-center justify-center shrink-0">
                            <SafeImage
                              src={item.image}
                              alt={item.name}
                              fallbackLabel={item.name}
                              className="w-full h-full object-contain"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                {item.sku && (
                                  <span className="inline-block font-mono text-[10px] font-bold text-[#C87943] tracking-wide">
                                    {item.sku}
                                  </span>
                                )}
                                <h4 className="font-display text-sm font-bold text-[#0F172B] line-clamp-1">
                                  {item.name}
                                </h4>
                                <p className="text-[11px] text-[#0F172B]/55 line-clamp-1">
                                  {item.categoryName}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Sleek Inline Quantity Pill + Quick Add + Collapsible Note Toggle */}
                            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <label className="inline-flex items-center rounded-lg bg-[#F8F4ED] border border-[#0F172B]/12 focus-within:border-[#C87943] focus-within:bg-white px-2.5 py-1 transition-colors">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#294F6B] mr-1.5">
                                    Qty
                                  </span>
                                  <input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={(e) =>
                                      updateQuantity(
                                        item.id,
                                        Math.max(1, parseInt(e.target.value, 10) || 1),
                                      )
                                    }
                                    aria-label={`Quantity for ${item.name}`}
                                    className="w-11 bg-transparent text-xs font-extrabold text-[#0F172B] text-center focus:outline-none tabular-nums"
                                  />
                                  <span className="text-[10px] font-medium text-[#0F172B]/45 ml-1">
                                    pcs
                                  </span>
                                </label>

                                {[5, 25].map((step) => (
                                  <button
                                    key={step}
                                    type="button"
                                    onClick={() => updateQuantity(item.id, item.quantity + step)}
                                    className="px-2 py-1 rounded-md bg-[#F1F3F4] hover:bg-[#0F172B] text-[#294F6B] hover:text-white text-[10px] font-bold transition-colors cursor-pointer tabular-nums"
                                  >
                                    +{step}
                                  </button>
                                ))}
                              </div>

                              {!showNoteInput && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedNotes((prev) => ({ ...prev, [item.id]: true }))
                                  }
                                  className="text-[11px] font-semibold text-[#C87943] hover:text-[#AA5927] hover:underline cursor-pointer"
                                >
                                  + Add note
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        {showNoteInput && (
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={item.notes || ''}
                              onChange={(e) => updateItemNotes(item.id, e.target.value)}
                              placeholder="Spec / capacity note (e.g., 500ml Amber, PTFE cap)..."
                              className="flex-1 px-3 py-1.5 rounded-lg bg-[#F8F4ED] border border-[#0F172B]/12 text-[11px] text-[#0F172B] placeholder:text-[#0F172B]/45 focus:outline-none focus:border-[#C87943] focus:bg-white"
                            />
                            {!item.notes && (
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedNotes((prev) => ({ ...prev, [item.id]: false }))
                                }
                                aria-label="Hide note input"
                                className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <form id="rfq-basket-form" onSubmit={handleSubmitRfq} className="space-y-4">
                  <div className="bg-white rounded-2xl p-3.5 border border-[#0F172B]/10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-xs text-[#0F172B]">
                      <Package className="w-4 h-4 text-[#C87943]" />
                      <span>
                        <strong>{totalItemsCount}</strong> product(s) ·{' '}
                        <strong>{totalUnitsCount}</strong> units
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep('list')}
                      className="text-xs font-bold text-[#C87943] hover:underline cursor-pointer"
                    >
                      Edit Items
                    </button>
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                      {error}
                    </div>
                  )}

                  <div className="bg-white rounded-2xl p-4 border border-[#0F172B]/10 space-y-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#294F6B] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Rashid Al Balushi"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/12 text-xs text-[#0F172B] focus:outline-none focus:border-[#C87943] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#294F6B] mb-1">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g., Oman Oilfield Services"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/12 text-xs text-[#0F172B] focus:outline-none focus:border-[#C87943] focus:bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#294F6B] mb-1">
                          Business Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/12 text-xs text-[#0F172B] focus:outline-none focus:border-[#C87943] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#294F6B] mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+968 9XXX XXXX"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/12 text-xs text-[#0F172B] focus:outline-none focus:border-[#C87943] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#294F6B] mb-1">
                        Delivery Destination
                      </label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/12 text-xs text-[#0F172B] focus:outline-none focus:border-[#C87943] focus:bg-white"
                      >
                        {GCC_COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#294F6B] mb-1">
                        Delivery / Tender Notes
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Mention preferred Incoterms (EXW Muscat / FOB Sohar / CIF), target delivery date, or UN/IATA packaging requirements..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/12 text-xs text-[#0F172B] focus:outline-none focus:border-[#C87943] focus:bg-white resize-none"
                      />
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Footer Actions */}
            {step !== 'receipt' && items.length > 0 && (
              <div className="p-4 bg-white border-t border-[#0F172B]/10 shrink-0">
                {step === 'list' ? (
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#C87943] to-[#D6783D] hover:from-[#B25C27] hover:to-[#C87943] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_6px_18px_rgba(196,106,50,0.3)] transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Proceed to Submit RFQ ({totalItemsCount})</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep('list')}
                      className="px-4 py-3 rounded-full border border-[#0F172B]/20 text-xs font-bold text-[#0F172B] hover:bg-[#F8F4ED] transition-colors cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="rfq-basket-form"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0F4C81] hover:bg-[#0B3A63] disabled:opacity-60 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting RFQ...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Combined RFQ</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
