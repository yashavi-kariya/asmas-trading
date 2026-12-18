import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { useQuoteCart } from '../context/QuoteCartContext.jsx';

export const QuoteButtonControl = ({ product, className = '' }) => {
  const { addItem, updateQuantity, getItemQuantity } = useQuoteCart();
  const qty = getItemQuantity(product.id);

  if (qty <= 0) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          addItem(product, 1);
        }}
        title="Add to Quote Basket"
        className={`inline-flex items-center justify-center gap-1 py-2.5 px-3.5 rounded-full text-xs font-bold border bg-[#F8F4ED] border-[#0F172B]/15 text-[#0F172B] hover:border-[#C87943] hover:text-[#C87943] transition-colors cursor-pointer shrink-0 ${className}`}
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Quote</span>
      </button>
    );
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex items-center rounded-full border border-[#C87943] bg-[#FDF5E8] text-[#AA5927] p-0.5 shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          updateQuantity(product.id, qty - 1);
        }}
        aria-label={`Decrease quantity for ${product.name}`}
        title={qty === 1 ? 'Remove from Quote Basket' : 'Decrease quantity'}
        className="w-7 h-7 rounded-full inline-flex items-center justify-center hover:bg-[#C87943] hover:text-white transition-colors cursor-pointer"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="min-w-[24px] text-center text-xs font-extrabold tabular-nums px-1">
        {qty}
      </span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          updateQuantity(product.id, qty + 1);
        }}
        aria-label={`Increase quantity for ${product.name}`}
        title="Increase quantity"
        className="w-7 h-7 rounded-full inline-flex items-center justify-center hover:bg-[#C87943] hover:text-white transition-colors cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
