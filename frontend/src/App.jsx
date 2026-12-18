import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { AboutPage } from './components/AboutPage.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import { AboutSection } from './components/AboutSection.jsx';
import { BestSellingSection } from './components/BestSellingSection.jsx';
import { ContactCtaBanner } from './components/ContactCtaBanner.jsx';
import { ContactPage } from './components/ContactPage.jsx';
import { FeaturedSection } from './components/FeaturedSection.jsx';
import { FloatingContactWidget } from './components/FloatingContactWidget.jsx';
import { Footer } from './components/Footer.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { LogisticsSection } from './components/LogisticsSection.jsx';
import {
  GalleryModal,
  InfoModal,
  ProductDetailModal,
  QuoteContactModal,
} from './components/Modals.jsx';
import { Navbar } from './components/Navbar.jsx';
import { ProductDetailPage } from './components/ProductDetailPage.jsx';
import { ProductsPage } from './components/ProductsPage.jsx';
import { QuoteCartDrawer } from './components/QuoteCartDrawer.jsx';
import { ServicesPage } from './components/ServicesPage.jsx';
import { QuoteCartProvider } from './context/QuoteCartContext.jsx';
import { HERO_SLIDES } from './data/catalog.js';
import { getCategories, getHeroSlides, getProducts } from './services/api.js';

const SECTION_IDS = ['home', 'about', 'products', 'logistics', 'contact-cta'];

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [heroSlides, setHeroSlides] = useState(HERO_SLIDES);
  const [categories, setCategories] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingBestSellers, setLoadingBestSellers] = useState(true);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  const [activeSection, setActiveSection] = useState('home');
  const [currentPage, setCurrentPage] = useState(() =>
    window.location.pathname === '/admin' ? 'admin' : 'home',
  );

  // Interactive Modal States
  const [detailProduct, setDetailProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quoteModalState, setQuoteModalState] = useState({
    open: false,
    mode: 'quote',
    product: null,
  });
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState(null);

  // Initial dynamic API hydration
  useEffect(() => {
    let active = true;

    async function loadInitialData() {
      const [slidesData, categoriesData, featuredData] = await Promise.all([
        getHeroSlides(),
        getCategories(),
        getProducts({ featured: true }),
      ]);

      if (!active) return;
      if (slidesData.length > 0) setHeroSlides(slidesData);
      setCategories(categoriesData);
      setFeaturedProducts(featuredData);
      setLoadingFeatured(false);
    }

    loadInitialData();
    return () => {
      active = false;
    };
  }, []);

  // Fetch products dynamically whenever selectedCategoryId or searchQuery changes
  useEffect(() => {
    let active = true;
    setLoadingBestSellers(true);

    const timer = window.setTimeout(async () => {
      const hasSearch = searchQuery.trim().length > 0;
      const data = await getProducts({
        category: selectedCategoryId,
        bestSeller: currentPage === 'home' && selectedCategoryId === 'all' && !hasSearch,
        q: hasSearch ? searchQuery : undefined,
      });

      if (!active) return;
      setBestSellers(data);
      setLoadingBestSellers(false);
    }, 160);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [selectedCategoryId, searchQuery, currentPage]);

  // Active section scroll spy for Navbar animated underline (Home page)
  useEffect(() => {
    if (currentPage === 'about') {
      setActiveSection('about');
      return;
    }
    if (currentPage === 'products') {
      setActiveSection('products');
      return;
    }
    if (currentPage === 'services') {
      setActiveSection('logistics');
      return;
    }
    if (currentPage === 'contact') {
      setActiveSection('contact-cta');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [currentPage]);

  const scrollToSection = useCallback(
    (sectionId) => {
      if (sectionId === 'about') {
        setCurrentPage('about');
        setActiveSection('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (sectionId === 'products') {
        setCurrentPage('products');
        setActiveSection('products');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (sectionId === 'logistics') {
        setCurrentPage('services');
        setActiveSection('logistics');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (sectionId === 'contact-cta') {
        setCurrentPage('contact');
        setActiveSection('contact-cta');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (currentPage !== 'home') {
        setCurrentPage('home');
        setActiveSection(sectionId);
        window.setTimeout(() => {
          if (sectionId === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
        return;
      }

      setActiveSection(sectionId);
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [currentPage],
  );

  const handleSelectCategory = useCallback((categoryId) => {
    setSelectedCategoryId(categoryId);
    setCurrentPage('products');
    setActiveSection('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRequestQuoteForProduct = useCallback((product) => {
    setDetailProduct(null);
    setQuoteModalState({ open: true, mode: 'quote', product });
  }, []);

  const handleOpenProductPage = useCallback((product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
    setActiveSection('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (currentPage === 'admin') {
    return (
      <MotionConfig reducedMotion="user">
        <AdminDashboard />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <QuoteCartProvider>
        <div className="min-h-screen flex flex-col bg-[#F8F4ED] text-[#0F172B] overflow-x-clip">
        {/* Smooth Top Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0F172B] via-[#C87943] to-[#E58E54] origin-left z-50"
        />

        <Navbar
          categories={categories}
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onSelectCategory={handleSelectCategory}
          onOpenQuote={() =>
            setQuoteModalState({ open: true, mode: 'quote', product: null })
          }
          onOpenGallery={() => setGalleryOpen(true)}
        />

        <main className="flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            {currentPage === 'about' ? (
              <motion.div
                key="page-about"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col"
              >
                <AboutPage
                  onNavigateHome={() => scrollToSection('home')}
                  onExploreProducts={() => scrollToSection('products')}
                  onOpenQuote={() =>
                    setQuoteModalState({ open: true, mode: 'quote', product: null })
                  }
                />
                <ContactCtaBanner
                  onOpenContact={() => scrollToSection('contact-cta')}
                />
              </motion.div>
            ) : currentPage === 'products' ? (
              <motion.div
                key="page-products"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col"
              >
                <ProductsPage
                  products={bestSellers}
                  categories={categories}
                  selectedCategoryId={selectedCategoryId}
                  searchQuery={searchQuery}
                  loading={loadingBestSellers}
                  onSelectCategory={setSelectedCategoryId}
                  onSearchChange={setSearchQuery}
                  onViewProduct={handleOpenProductPage}
                  onNavigateHome={() => scrollToSection('home')}
                />
                <ContactCtaBanner
                  onOpenContact={() => scrollToSection('contact-cta')}
                />
              </motion.div>
            ) : currentPage === 'product-detail' && selectedProduct ? (
              <motion.div
                key={`page-product-${selectedProduct.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col"
              >
                <ProductDetailPage
                  product={selectedProduct}
                  allProducts={bestSellers}
                  onNavigateHome={() => scrollToSection('home')}
                  onNavigateProducts={() => scrollToSection('products')}
                  onSelectCategory={handleSelectCategory}
                  onViewProduct={handleOpenProductPage}
                  onOpenInquiryModal={(prod) =>
                    setQuoteModalState({ open: true, mode: 'quote', product: prod })
                  }
                />
              </motion.div>
            ) : currentPage === 'services' ? (
              <motion.div
                key="page-services"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col"
              >
                <ServicesPage
                  onNavigateHome={() => scrollToSection('home')}
                  onRequestServiceQuote={() => scrollToSection('contact-cta')}
                />
                <ContactCtaBanner
                  onOpenContact={() => scrollToSection('contact-cta')}
                />
              </motion.div>
            ) : currentPage === 'contact' ? (
              <motion.div
                key="page-contact"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 flex flex-col"
              >
                <ContactPage onNavigateHome={() => scrollToSection('home')} />
              </motion.div>
            ) : (
              <motion.div
                key="page-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <HeroSection
                  slides={heroSlides}
                  onExploreProducts={() => scrollToSection('products')}
                  onOpenContact={() => scrollToSection('contact-cta')}
                />

                <AboutSection onLearnMore={() => scrollToSection('about')} />

                <BestSellingSection
                  products={bestSellers}
                  categories={categories}
                  selectedCategoryId={selectedCategoryId}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  loading={loadingBestSellers}
                  onSelectCategory={setSelectedCategoryId}
                  onViewProduct={handleOpenProductPage}
                />

                <FeaturedSection
                  products={featuredProducts}
                  loading={loadingFeatured}
                  onViewProduct={handleOpenProductPage}
                />

                <LogisticsSection
                  onViewAllServices={() => scrollToSection('logistics')}
                  onLearnMore={() => setInfoTopic('logistics')}
                />

                <ContactCtaBanner
                  onOpenContact={() => scrollToSection('contact-cta')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          categories={categories}
          onNavigate={scrollToSection}
          onSelectCategory={handleSelectCategory}
          onOpenGallery={() => setGalleryOpen(true)}
          onOpenLegal={setInfoTopic}
        />

        {/* Interactive Modals */}
        <ProductDetailModal
          product={detailProduct}
          onClose={() => setDetailProduct(null)}
          onRequestQuote={handleRequestQuoteForProduct}
        />

        <QuoteContactModal
          open={quoteModalState.open}
          mode={quoteModalState.mode}
          initialProduct={quoteModalState.product}
          onClose={() =>
            setQuoteModalState((prev) => ({ ...prev, open: false }))
          }
        />

        <GalleryModal
          open={galleryOpen}
          onClose={() => setGalleryOpen(false)}
        />

        <InfoModal
          topic={infoTopic}
          onClose={() => setInfoTopic(null)}
          onOpenQuote={() =>
            setQuoteModalState({ open: true, mode: 'quote', product: null })
          }
        />

        <QuoteCartDrawer onBrowseProducts={() => scrollToSection('products')} />

        <FloatingContactWidget
          onOpenInquiry={() =>
            setQuoteModalState({ open: true, mode: 'contact', product: null })
          }
          onNavigateContact={() => scrollToSection('contact-cta')}
        />
      </div>
      </QuoteCartProvider>
    </MotionConfig>
  );
}
