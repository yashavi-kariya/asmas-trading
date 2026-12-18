import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  LayoutGrid,
  List,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { useQuoteCart } from '../context/QuoteCartContext.jsx';
import { PageHeroBanner } from './PageHeroBanner.jsx';
import { SafeImage } from './SafeImage.jsx';

export const ProductsPage = ({
  products,
  categories,
  selectedCategoryId,
  searchQuery,
  loading,
  onSelectCategory,
  onSearchChange,
  onViewProduct,
  onNavigateHome,
}) => {
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCardId, setSelectedCardId] = useState(null);
  const { addItem, getItemQuantity, openDrawer } = useQuoteCart();

  const sortedProducts = useMemo(() => {
    const list = [...products];
    if (sortBy === 'rating') {
      return list.sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'name') {
      return list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [products, sortBy]);

  const activeCategoryName = useMemo(() => {
    if (selectedCategoryId === 'all') return 'All Products';
    return categories.find((c) => c.id === selectedCategoryId)?.name || 'Category';
  }, [categories, selectedCategoryId]);

  const totalCount = useMemo(
    () => categories.reduce((sum, c) => sum + (c.productCount || 0), 0),
    [categories],
  );

  return (
    <div className="flex-1 bg-[#F8F4ED]">
      <PageHeroBanner
        titlePrimary="PRODUCTS"
        titleHighlight="CATALOG"
        breadcrumbLabel="PRODUCTS CATALOG"
        onNavigateHome={onNavigateHome}
      />

      {/* 2. Sidebar + Main Product Grid */}
      <section className="relative bg-gradient-to-b from-[#F8F4ED] via-[#F4ECE1] to-[#F9F6F1] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: Search & Categories */}
            <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-24">
              {/* Search Box Card */}
              <div className="bg-white rounded-2xl p-5 shadow-[0_10px_28px_rgba(25,59,83,0.06)] border border-[#0F172B]/10">
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F172B] mb-3">
                  Search Products
                </h2>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#294F6B]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search SKU, IATA, bottle..."
                    aria-label="Search catalog products"
                    className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#F8F4ED] border border-[#0F172B]/15 text-sm text-[#0F172B] placeholder:text-[#0F172B]/45 focus:outline-none focus:border-[#C87943] focus:bg-white transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#0F172B]/50 hover:text-[#C87943] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Categories Card */}
              <div className="bg-white rounded-2xl p-5 shadow-[0_10px_28px_rgba(25,59,83,0.06)] border border-[#0F172B]/10">
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F172B] mb-3.5">
                  Categories
                </h2>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectCategory('all')}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      selectedCategoryId === 'all'
                        ? 'bg-[#0F172B] text-white shadow-xs'
                        : 'text-[#0F172B] hover:bg-[#F8F4ED] hover:text-[#C87943]'
                    }`}
                  >
                    <span>All Products</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full tabular-nums ${
                        selectedCategoryId === 'all'
                          ? 'bg-white/15 text-white'
                          : 'bg-[#F4ECE1] text-[#0F172B]'
                      }`}
                    >
                      {totalCount || products.length}
                    </span>
                  </button>

                  {categories.map((cat) => {
                    const isActive = selectedCategoryId === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => onSelectCategory(cat.id)}
                        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-left text-sm font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#0F172B] text-white shadow-xs'
                            : 'text-[#0F172B] hover:bg-[#F8F4ED] hover:text-[#C87943]'
                        }`}
                      >
                        <span className="truncate">{cat.name}</span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full tabular-nums shrink-0 ${
                            isActive
                              ? 'bg-white/15 text-white'
                              : 'bg-[#F4ECE1] text-[#0F172B]'
                          }`}
                        >
                          {cat.productCount}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Main Content: Toolbar & Product Grid */}
            <div className="lg:col-span-9">
              {/* Top Toolbar */}
              <div className="bg-white rounded-2xl px-5 py-3.5 shadow-[0_8px_24px_rgba(25,59,83,0.05)] border border-[#0F172B]/10 flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2.5 text-sm text-[#0F172B]">
                  <SlidersHorizontal className="w-4 h-4 text-[#C87943]" aria-hidden="true" />
                  <span>
                    Showing <strong className="text-[#0F172B] tabular-nums">{sortedProducts.length}</strong>{' '}
                    {sortedProducts.length === 1 ? 'product' : 'products'} in{' '}
                    <strong className="text-[#C87943]">{activeCategoryName}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#294F6B]">
                    <label htmlFor="catalog-sort">Sort:</label>
                    <select
                      id="catalog-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-1.5 rounded-lg bg-[#F8F4ED] border border-[#0F172B]/15 text-xs font-semibold text-[#0F172B] focus:outline-none focus:border-[#C87943] cursor-pointer"
                    >
                      <option value="featured">Default Order</option>
                      <option value="rating">Top Rated</option>
                      <option value="name">Name (A–Z)</option>
                    </select>
                  </div>

                  {/* Grid / List View Switcher */}
                  <div className="hidden sm:inline-flex items-center p-1 rounded-lg bg-[#F8F4ED] border border-[#0F172B]/10">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                        viewMode === 'grid'
                          ? 'bg-[#0F172B] text-white'
                          : 'text-[#0F172B]/65 hover:text-[#0F172B]'
                      }`}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                        viewMode === 'list'
                          ? 'bg-[#0F172B] text-white'
                          : 'text-[#0F172B]/65 hover:text-[#0F172B]'
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Products Grid / List */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-2xl p-5 shadow-sm border border-[#0F172B]/8 animate-pulse"
                    >
                      <div className="aspect-[4/3] rounded-xl bg-[#F1F3F4]" />
                      <div className="mt-4 h-5 bg-[#F1F3F4] rounded w-3/4" />
                      <div className="mt-2 h-4 bg-[#F1F3F4] rounded w-full" />
                      <div className="mt-5 h-10 bg-[#F1F3F4] rounded-full w-full" />
                    </div>
                  ))}
                </div>
              ) : sortedProducts.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-[#0F172B]/10 shadow-sm">
                  <p className="text-base font-semibold text-[#0F172B]">
                    No products match your search or selected category.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory('all');
                      onSearchChange('');
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#0F172B] hover:bg-[#C87943] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Show All Products
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  <motion.div
                    layout
                    className={
                      viewMode === 'grid'
                        ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                        : 'space-y-4'
                    }
                  >
                    {sortedProducts.map((product, index) => {
                      const isCardActive = selectedCardId === product.id;
                      return (
                        <motion.article
                          key={product.id}
                          layout
                          onClick={() => {
                            setSelectedCardId(product.id);
                            onViewProduct(product);
                          }}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{
                            duration: 0.35,
                            delay: Math.min(index * 0.04, 0.24),
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          whileHover={{ y: -5 }}
                          className={`group card-border-shell cursor-pointer ${
                            isCardActive
                              ? 'is-active'
                              : 'shadow-[0_10px_28px_rgba(25,59,83,0.06)]'
                          }`}
                        >
                          <div
                            className={`relative z-10 h-full bg-white rounded-[14px] p-5 overflow-hidden ${
                              viewMode === 'list'
                                ? 'flex flex-col sm:flex-row items-center gap-6'
                                : 'flex flex-col justify-between'
                            }`}
                          >
                            {/* Top Navy-to-Copper Accent Bar */}
                            <div
                              aria-hidden="true"
                              className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0F172B] via-[#C87943] to-[#0F172B] transition-transform duration-300 origin-center ${
                                isCardActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                              }`}
                            />

                            {/* Image Box */}
                            <div
                              className={`relative rounded-xl bg-[#F8F4ED] border border-[#0F172B]/8 flex items-center justify-center p-3 overflow-hidden shrink-0 ${
                                viewMode === 'list' ? 'w-full sm:w-48 h-36' : 'aspect-[4/3] w-full mb-4'
                              }`}
                            >
                              <SafeImage
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                                fallbackLabel={product.name}
                                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-108"
                              />
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-white/90 border border-[#0F172B]/10 font-mono text-[10px] font-semibold text-[#0F172B] tabular-nums">
                                {product.sku}
                              </span>
                            </div>

                            {/* Details */}
                            <div className="flex-1 flex flex-col justify-between w-full">
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#294F6B]">
                                    {product.categoryName}
                                  </span>
                                  <span className="text-[10px] font-semibold text-[#C87943] truncate max-w-[130px]">
                                    {product.certification}
                                  </span>
                                </div>

                                <h3
                                  className={`mt-1.5 font-display text-[17px] font-bold transition-colors line-clamp-1 ${
                                    isCardActive
                                      ? 'text-[#C87943]'
                                      : 'text-[#0F172B] group-hover:text-[#0F172B]'
                                  }`}
                                >
                                  {product.name}
                                </h3>

                                <p className="mt-1.5 text-xs leading-relaxed text-[#0F172B]/75 line-clamp-2">
                                  {product.shortDescription}
                                </p>

                                <div className="mt-2.5 flex items-center gap-1.5">
                                  <div className="flex items-center gap-0.5 text-[#C87943]">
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

                              <div className="mt-4 flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedCardId(product.id);
                                    onViewProduct(product);
                                  }}
                                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer group/btn ${
                                    isCardActive
                                      ? 'bg-[#C87943] hover:bg-[#AA5927] text-white shadow-[0_6px_18px_rgba(196,106,50,0.3)]'
                                      : 'bg-[#0F172B] hover:bg-[#C87943] text-white'
                                  }`}
                                >
                                  <span>Details</span>
                                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    addItem(product, 1);
                                  }}
                                  onDoubleClick={(e) => {
                                    e.stopPropagation();
                                    openDrawer();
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
                          </div>
                        </motion.article>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
