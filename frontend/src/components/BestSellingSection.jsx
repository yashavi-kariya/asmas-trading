import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Plus, Search, Star, X } from 'lucide-react';
import { useQuoteCart } from '../context/QuoteCartContext.jsx';
import { SafeImage } from './SafeImage.jsx';

function useVisibleCardsCount() {
  const [count, setCount] = useState(() => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth >= 1024) return 4;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setCount(4);
      else if (window.innerWidth >= 640) setCount(2);
      else setCount(1);
    };
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return count;
}

export const BestSellingSection = ({
  products,
  categories,
  selectedCategoryId,
  searchQuery = '',
  onSearchChange,
  loading,
  onSelectCategory,
  onViewProduct,
}) => {
  const visibleCount = useVisibleCardsCount();
  const { addItem, getItemQuantity } = useQuoteCart();
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedCardId, setSelectedCardId] = useState(null);

  useEffect(() => {
    setStartIndex(0);
  }, [selectedCategoryId, searchQuery, visibleCount, products.length]);

  const maxStart = Math.max(0, products.length - visibleCount);
  const canNavigate = products.length > visibleCount;

  const visibleProducts = useMemo(() => {
    if (products.length <= visibleCount) return products;
    const slice = [];
    for (let i = 0; i < visibleCount; i++) {
      slice.push(products[(startIndex + i) % products.length]);
    }
    return slice;
  }, [products, startIndex, visibleCount]);

  const handlePrev = () => {
    if (!canNavigate) return;
    setDirection(-1);
    setStartIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const handleNext = () => {
    if (!canNavigate) return;
    setDirection(1);
    setStartIndex((prev) => (prev + 1) % products.length);
  };

  return (
    <section
      id="products"
      aria-labelledby="best-selling-heading"
      className="relative bg-gradient-to-b from-[#F8F4ED] via-[#F4ECE1] to-[#F9F6F1] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Subtle Ambient Theme Mesh Blobs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -18, 0], y: [0, 14, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-20 right-10 w-80 h-80 rounded-full bg-[#C87943]/12 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 16, 0], y: [0, -14, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#0F172B]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-3 text-sm font-semibold text-[#0F172B]">
            <span className="w-7 h-[2px] bg-[#C87943] rounded-full" aria-hidden="true" />
            <span>Our Products</span>
            <span className="w-7 h-[2px] bg-[#C87943] rounded-full" aria-hidden="true" />
          </div>
          <h2
            id="best-selling-heading"
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0F172B] uppercase"
          >
            Sampling &amp; Supply Catalog
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#0F172B]/75">
            Explore IATA, UN &amp; API-compliant sampling containers, gauging tools, and safety gear.
          </p>
        </motion.div>

        {/* Unified Glassmorphic Catalog Command Dock */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-2xl bg-white/90 backdrop-blur-md border border-[#0F172B]/12 p-2 shadow-[0_14px_34px_rgba(15,23,43,0.07)] flex flex-col xl:flex-row items-center justify-between gap-2.5"
        >
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap xl:flex-nowrap items-center justify-center gap-1.5 w-full xl:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategoryId === 'all'
                  ? 'text-white'
                  : 'text-[#0F172B]/80 hover:text-[#C87943] hover:bg-[#F8F4ED]'
              }`}
            >
              {selectedCategoryId === 'all' && (
                <motion.span
                  layoutId="activeCategoryPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#061D30] to-[#0F172B] shadow-sm"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {selectedCategoryId === 'all' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C87943]" />
                )}
                All Best Sellers
              </span>
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#0F172B]/80 hover:text-[#C87943] hover:bg-[#F8F4ED]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#061D30] to-[#0F172B] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C87943]" />
                    )}
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Integrated Search + Live Result Counter */}
          {onSearchChange && (
            <div className="flex items-center gap-2 w-full sm:w-96 xl:w-72 shrink-0">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#294F6B]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search SKU, IATA..."
                  aria-label="Search sampling products"
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/10 text-xs sm:text-sm text-[#0F172B] placeholder:text-[#0F172B]/45 focus:outline-none focus:border-[#C87943] focus:bg-white transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#0F172B]/50 hover:text-[#C87943] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <span className="hidden sm:inline-flex items-center px-2.5 py-2 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/10 font-mono text-[11px] font-bold text-[#C87943] tabular-nums shrink-0">
                {products.length}
              </span>
            </div>
          )}
        </motion.div>

        {/* Carousel Stage */}
        <div className="mt-8 sm:mt-10 relative">
          {/* Desktop Prev Arrow */}
          {canNavigate && (
            <motion.button
              type="button"
              onClick={handlePrev}
              aria-label="Previous best selling products"
              whileHover={{ scale: 1.08, x: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.16 }}
              className="hidden xl:flex absolute -left-14 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white items-center justify-center shadow-[0_6px_18px_rgba(25,59,83,0.22)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943]"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
          )}

          {/* Desktop Next Arrow */}
          {canNavigate && (
            <motion.button
              type="button"
              onClick={handleNext}
              aria-label="Next best selling products"
              whileHover={{ scale: 1.08, x: 2 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.16 }}
              className="hidden xl:flex absolute -right-14 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white items-center justify-center shadow-[0_6px_18px_rgba(25,59,83,0.22)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87943]"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-5 shadow-sm border border-[#0F172B]/6 animate-pulse"
                >
                  <div className="aspect-[4/3] rounded-lg bg-[#F1F3F4]" />
                  <div className="mt-4 h-5 bg-[#F1F3F4] rounded w-3/4" />
                  <div className="mt-2 h-4 bg-[#F1F3F4] rounded w-1/2" />
                  <div className="mt-5 h-10 bg-[#F1F3F4] rounded-full w-full" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-xl p-10 text-center border border-[#0F172B]/10">
              <p className="text-base font-medium text-[#0F172B]">
                No sampling products match your current filter or search.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('all');
                  if (onSearchChange) onSearchChange('');
                }}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#0F172B] text-white text-sm font-semibold hover:bg-[#294F6B] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={`${selectedCategoryId}-${searchQuery}-${startIndex}-${visibleCount}`}
                initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {visibleProducts.map((product, index) => {
                  const isCardActive = selectedCardId === product.id;
                  return (
                  <motion.article
                    key={product.id}
                    onClick={() => {
                      setSelectedCardId(product.id);
                      onViewProduct(product);
                    }}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -6 }}
                    className={`group card-border-shell cursor-pointer ${
                      isCardActive
                        ? 'is-active'
                        : 'shadow-[0_8px_28px_rgba(25,59,83,0.07)] hover:shadow-[0_16px_36px_rgba(25,59,83,0.13)]'
                    }`}
                  >
                    <div className="relative z-10 h-full bg-white rounded-[14px] p-5 flex flex-col justify-between overflow-hidden">
                      {/* Top Navy-to-Copper Accent Bar on Hover or Click */}
                      <div
                        aria-hidden="true"
                        className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0F172B] via-[#C87943] to-[#0F172B] transition-transform duration-300 origin-center ${
                          isCardActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />

                      <div>
                        {/* SKU & Certification Micro-Header */}
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="font-mono text-[10.5px] font-semibold text-[#294F6B]/80 tabular-nums">
                            {product.sku}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#F8F4ED] border border-[#0F172B]/10 text-[10px] font-semibold text-[#C87943] truncate max-w-[140px]">
                            {product.certification}
                          </span>
                        </div>

                        {/* Clean Studio Image Box */}
                        <div className="relative aspect-[4/3] w-full rounded-lg bg-white overflow-hidden flex items-center justify-center p-2 border border-[#0F172B]/6">
                          <SafeImage
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            fallbackLabel={product.name}
                            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-108"
                          />
                        </div>

                        {/* Title & Rating */}
                        <div className="mt-4">
                          <h3
                            className={`font-display text-[17px] font-bold transition-colors line-clamp-1 ${
                              isCardActive
                                ? 'text-[#C87943]'
                                : 'text-[#0F172B] group-hover:text-[#0F172B]'
                            }`}
                          >
                            {product.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#0F172B]/70 line-clamp-2">
                            {product.shortDescription}
                          </p>

                          <div className="mt-2.5 flex items-center gap-1.5">
                            <div
                              className="flex items-center gap-0.5 text-[#C87943]"
                              aria-label={`Rated ${product.rating} out of 5`}
                            >
                              {Array.from({ length: 5 }).map((_, starIdx) => (
                                <Star
                                  key={starIdx}
                                  className={`w-3.5 h-3.5 ${
                                    starIdx < Math.floor(product.rating)
                                      ? 'fill-[#C87943] text-[#C87943]'
                                      : 'fill-[#C87943]/30 text-[#C87943]/50'
                                  }`}
                                  aria-hidden="true"
                                />
                              ))}
                            </div>
                            <span className="text-xs font-medium text-[#0F172B]/70 tabular-nums">
                              ({product.rating.toFixed(1)})
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Action CTA */}
                      <div className="mt-5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCardId(product.id);
                            onViewProduct(product);
                          }}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F172B] ${
                            isCardActive
                              ? 'bg-[#C87943] hover:bg-[#AA5927] text-white shadow-[0_6px_18px_rgba(196,106,50,0.3)]'
                              : 'bg-[#0F172B] hover:bg-[#C87943] text-white'
                          }`}
                        >
                          <span>View Details</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            addItem(product, 1);
                          }}
                          title="Add to Quote Basket"
                          className={`inline-flex items-center justify-center gap-1 py-2.5 px-3.5 rounded-full text-xs font-bold border transition-colors cursor-pointer shrink-0 ${
                            getItemQuantity(product.id) > 0
                              ? 'bg-[#FDF5E8] border-[#C87943] text-[#AA5927]'
                              : 'bg-[#F8F4ED] border-[#0F172B]/15 text-[#0F172B] hover:border-[#C87943] hover:text-[#C87943]'
                          }`}
                        >
                          {getItemQuantity(product.id) > 0 ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>{getItemQuantity(product.id)}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Quote</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Responsive Carousel Controls (tablet / laptop / mobile) */}
          {canNavigate && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <motion.button
                type="button"
                onClick={handlePrev}
                aria-label="Previous products"
                whileTap={{ scale: 0.92 }}
                className="xl:hidden w-11 h-11 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white inline-flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>

              <div className="flex items-center gap-2" aria-label="Carousel progress">
                {Array.from({ length: Math.min(products.length, maxStart + 2) }).map((_, dotIdx) => {
                  const active = dotIdx === startIndex % Math.min(products.length, maxStart + 2);
                  return (
                    <button
                      key={dotIdx}
                      type="button"
                      aria-label={`Show product group ${dotIdx + 1}`}
                      onClick={() => {
                        setDirection(dotIdx > startIndex ? 1 : -1);
                        setStartIndex(dotIdx);
                      }}
                      className="p-1 cursor-pointer"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          active ? 'w-6 bg-[#C87943]' : 'w-2 bg-[#0F172B]/25 hover:bg-[#0F172B]/50'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                onClick={handleNext}
                aria-label="Next products"
                whileTap={{ scale: 0.92 }}
                className="xl:hidden w-11 h-11 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white inline-flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
