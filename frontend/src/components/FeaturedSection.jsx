import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { useQuoteCart } from '../context/QuoteCartContext.jsx';
import { SafeImage } from './SafeImage.jsx';
import { WorldMapSvg } from './WorldMapSvg.jsx';

export const FeaturedSection = ({
  products,
  loading,
  onViewProduct,
}) => {
  const [selectedCardId, setSelectedCardId] = useState(null);
  const { addItem, getItemQuantity } = useQuoteCart();
  return (
    <section
      id="featured-products"
      aria-labelledby="featured-products-heading"
      className="relative bg-gradient-to-b from-[#E7EEF4] via-[#EFF4F8] to-[#E5ECF2] py-14 sm:py-18 lg:py-20 overflow-hidden"
    >
      {/* Ambient Steel & Copper Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 16, 0], y: [0, 12, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-20 top-10 w-72 h-72 rounded-full bg-[#0F172B]/12 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -14, 0], y: [0, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-[#C87943]/12 blur-3xl"
      />
      {/* Subtle Background Dotted World Map on Right */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 w-[520px] max-w-[85vw] opacity-70"
      >
        <WorldMapSvg dotColor="#0F172B" opacity={0.13} />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-sm font-semibold text-[#294F6B]">
            Our Featured Products
          </p>
          <h2
            id="featured-products-heading"
            className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0F172B] uppercase"
          >
            Featured Products
          </h2>
        </motion.div>

        {/* Three Featured Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {loading
            ? Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-6 shadow-sm border border-[#0F172B]/6 animate-pulse"
                >
                  <div className="h-44 rounded-lg bg-[#F1F3F4]" />
                  <div className="mt-5 h-5 bg-[#F1F3F4] rounded w-2/3" />
                  <div className="mt-2 h-4 bg-[#F1F3F4] rounded w-full" />
                  <div className="mt-5 h-10 bg-[#F1F3F4] rounded-full w-40" />
                </div>
              ))
            : products.slice(0, 3).map((product, index) => {
                const isCardActive = selectedCardId === product.id;
                return (
                <motion.article
                  key={product.id}
                  onClick={() => {
                    setSelectedCardId(product.id);
                    onViewProduct(product);
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className={`group card-border-shell cursor-pointer ${
                    isCardActive
                      ? 'is-active'
                      : 'shadow-[0_8px_28px_rgba(25,59,83,0.07)] hover:shadow-[0_18px_40px_rgba(25,59,83,0.13)]'
                  }`}
                >
                  <div className="relative z-10 h-full bg-white/98 backdrop-blur-xs rounded-[14px] p-6 flex flex-col justify-between overflow-hidden">
                    <div
                      aria-hidden="true"
                      className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0F172B] via-[#C87943] to-[#0F172B] transition-transform duration-300 origin-center ${
                        isCardActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                    <div>
                      {/* Optional Backend-Supported Corner Label */}
                      {product.badge && (
                        <div className="mb-2 flex items-center justify-between">
                          <span className="inline-block px-3 py-1 rounded-md bg-[#C87943] text-white text-xs font-semibold tracking-wide">
                            {product.badge}
                          </span>
                          <span className="font-mono text-[11px] text-[#294F6B]/75 tabular-nums">
                            {product.sku}
                          </span>
                        </div>
                      )}

                      {/* Product Studio Image */}
                      <div className="h-44 sm:h-48 w-full flex items-center justify-center overflow-hidden rounded-lg bg-white p-2 border border-[#0F172B]/6">
                        <SafeImage
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          fallbackLabel={product.name}
                          className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-108"
                        />
                      </div>

                      {/* Title & Description */}
                      <h3
                        className={`mt-4 font-display text-lg sm:text-[19px] font-bold transition-colors ${
                          isCardActive
                            ? 'text-[#C87943]'
                            : 'text-[#0F172B] group-hover:text-[#0F172B]'
                        }`}
                      >
                        {product.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0F172B]/75 line-clamp-2">
                        {product.shortDescription}
                      </p>
                    </div>

                    {/* CTA Button */}
                    <div className="mt-6 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCardId(product.id);
                          onViewProduct(product);
                        }}
                        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 cursor-pointer group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F172B] ${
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
                        className={`inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                          getItemQuantity(product.id) > 0
                            ? 'bg-[#FDF5E8] border-[#C87943] text-[#AA5927]'
                            : 'bg-[#F8F4ED] border-[#0F172B]/15 text-[#0F172B] hover:border-[#C87943] hover:text-[#C87943]'
                        }`}
                      >
                        {getItemQuantity(product.id) > 0 ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>In Quote ({getItemQuantity(product.id)})</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Quote</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
                );
              })}
        </div>
      </div>
    </section>
  );
};
