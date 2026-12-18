import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock as FiLock,
  Plus as FiPlus,
  Trash2 as FiTrash2,
  MessageCircle as FiMessageCircle,
  Mail as FiMail,
  CheckCircle as FiCheckCircle,
  RefreshCw as FiRefreshCw,
  LogOut as FiLogOut,
  Send as FiSend,
  Edit2 as FiEdit2,
  Box as FiBox,
  ExternalLink as FiExternalLink,
  BarChart2 as FiBarChart2,
  Shield as FiShield,
  Menu as FiMenu,
  X as FiX,
  Search as FiSearch,
  AlertCircle as FiAlertCircle,
  ArrowRight as FiArrowRight,
  User as FiUser,
  Eye as FiEye,
  EyeOff as FiEyeOff,
  Check as FiCheck,
} from 'lucide-react';
import { PRODUCTS as catalogProducts } from '../data/catalog.js';
import asmasLogo from '../assets/images/asmas-logo.png';
import adminHeroBg from '../assets/images/hero_oman_port_banner.jpg';

const localProducts = catalogProducts.map((p) => ({
  id: p.slug || p.id,
  slug: p.slug || p.id,
  title: p.name,
  category: p.categoryName,
  categorySlug: p.categoryId,
  desc: p.shortDescription,
  specs: Array.isArray(p.specifications) ? p.specifications.join('; ') : p.certification || '',
  image: p.image,
  isBestSeller: Boolean(p.isBestSeller),
  isFeatured: Boolean(p.isFeatured),
}));

const API_BASE = '/api';

export default function AdminDashboard() {

  // Authentication & Session States
  const [token, setToken] = useState(() => localStorage.getItem('asmas_admin_token') || null);
  const [adminUser, setAdminUser] = useState(null);
  const [verifyingSession, setVerifyingSession] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Layout & Navigation States (WHITE THEME ONLY - NO DATABASE LEAKS)
  const [activeTab, setActiveTab] = useState('products'); // 'overview', 'products', 'product-inquiries', 'random-inquiries'
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Data States
  const [products, setProducts] = useState(localProducts);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filtering & Search
  const [productSearch, setProductSearch] = useState('');
  const [productCategory, setProductCategory] = useState('All');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState('All');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [replyingInquiry, setReplyingInquiry] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [replySubject, setReplySubject] = useState('');
  const [replySending, setReplySending] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState('');

  // Form State for New Product
  const [newProduct, setNewProduct] = useState({
    title: '',
    category: 'Sampling Cans & Bottles',
    categorySlug: 'sampling-cans-bottles',
    desc: '',
    specs: '',
    image: '',
    isBestSeller: false,
    isFeatured: false
  });

  // Verify Admin Session on Every Mount
  useEffect(() => {
    const verifySession = async () => {
      const storedToken = localStorage.getItem('asmas_admin_token');
      if (!storedToken) {
        setToken(null);
        setAdminUser(null);
        setVerifyingSession(false);
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/admin/verify`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${storedToken}`
          }
        });
        const data = await res.json();
        if (data.success && data.valid) {
          setToken(storedToken);
          setAdminUser(data.admin || { username: 'ASMAS-admin', role: 'admin' });
          fetchProducts();
          fetchInquiries(storedToken);
        } else {
          handleLogout();
        }
      } catch (err) {
        console.warn('Admin session verification notice:', err.message);
        handleLogout();
      } finally {
        setVerifyingSession(false);
      }
    };

    verifySession();
  }, []);

  const showNotification = (msg) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(''), 4000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success && data.token) {
        setToken(data.token);
        setAdminUser(data.admin);
        localStorage.setItem('asmas_admin_token', data.token);
        fetchProducts();
        fetchInquiries(data.token);
      } else {
        setLoginError(data.message || 'Invalid username or password');
      }
    } catch {
      setLoginError('Authentication service unreachable. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setAdminUser(null);
    localStorage.removeItem('asmas_admin_token');
    setActiveTab('products');
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/products`);
      if (res.ok) {
        const data = await res.json();
        const prods = data.data || data.products || [];
        if (prods && prods.length > 0) {
          setProducts(prods);
          setLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Error fetching products:', err.message);
    }
    setProducts(localProducts);
    setLoading(false);
  };

  const fetchInquiries = async (authToken = token) => {
    if (!authToken) return;
    try {
      const res = await fetch(`${API_BASE}/inquiries`, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setInquiries(data.data || []);
        }
      }
    } catch (err) {
      console.warn('Error fetching inquiries:', err.message);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    const slug = newProduct.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Date.now();
    const createdItem = {
      ...newProduct,
      id: slug,
      slug,
      image: newProduct.image || 'https://www.asmastrade.com/wp-content/uploads/2019/06/bottel-crates-1-300x300.png'
    };

    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newProduct)
      });
      const data = await res.json();
      if (data.success) {
        fetchProducts();
        showNotification('Product added successfully!');
      } else {
        setProducts(prev => [createdItem, ...prev]);
        showNotification('Product added locally.');
      }
    } catch {
      setProducts(prev => [createdItem, ...prev]);
      showNotification('Product added locally.');
    }

    setShowAddModal(false);
    setNewProduct({
      title: '',
      category: 'Sampling Cans & Bottles',
      categorySlug: 'sampling-cans-bottles',
      desc: '',
      specs: '',
      image: '',
      isBestSeller: false,
      isFeatured: false
    });
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;

    try {
      const res = await fetch(`${API_BASE}/products/${editingProduct.id || editingProduct.slug}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editingProduct)
      });
      const data = await res.json();
      if (data.success) {
        fetchProducts();
        showNotification('Product updated successfully!');
      } else {
        setProducts(prev => prev.map(p => (p.id === editingProduct.id || p.slug === editingProduct.slug) ? editingProduct : p));
        showNotification('Product updated.');
      }
    } catch {
      setProducts(prev => prev.map(p => (p.id === editingProduct.id || p.slug === editingProduct.slug) ? editingProduct : p));
      showNotification('Product updated.');
    }

    setEditingProduct(null);
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await fetch(`${API_BASE}/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        fetchProducts();
        showNotification('Product deleted successfully.');
        return;
      }
    } catch (err) {
      console.error(err);
    }
    setProducts(prev => prev.filter(p => p.id !== id && p.slug !== id));
    showNotification('Product removed.');
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`${API_BASE}/inquiries/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        fetchInquiries();
        showNotification(`Status updated to "${newStatus}"`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!confirm('Are you sure you want to delete this inquiry?')) return;
    try {
      const res = await fetch(`${API_BASE}/inquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        fetchInquiries();
        showNotification('Inquiry deleted successfully.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendReplyEmail = async (e) => {
    e.preventDefault();
    if (!replyingInquiry || !replyText) return;
    setReplySending(true);

    try {
      const res = await fetch(`${API_BASE}/inquiries/${replyingInquiry.id}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          replyMessage: replyText,
          subject: replySubject || `RE: ASMAS Trading Inquiry - ${replyingInquiry.product_name || replyingInquiry.subject || 'Industrial Products'}`
        })
      });
      const data = await res.json();
      if (data.success) {
        showNotification('Reply email sent successfully!');
        fetchInquiries();
      } else {
        alert('Reply notification: ' + data.message);
      }
    } catch (err) {
      alert('Error sending reply: ' + err.message);
    } finally {
      setReplySending(false);
      setReplyingInquiry(null);
      setReplyText('');
      setReplySubject('');
    }
  };

  // Filtered Products
  const filteredProducts = products.filter(p => {
    const matchesSearch = !productSearch ||
      p.title.toLowerCase().includes(productSearch.toLowerCase()) ||
      (p.desc && p.desc.toLowerCase().includes(productSearch.toLowerCase())) ||
      (p.category && p.category.toLowerCase().includes(productSearch.toLowerCase()));
    const matchesCategory = productCategory === 'All' || p.category === productCategory || p.categorySlug === productCategory;
    return matchesSearch && matchesCategory;
  });

  // Filtered Inquiries
  const productInquiries = inquiries.filter(i => {
    const isProd = i.type === 'product';
    const matchesStatus = inquiryStatusFilter === 'All' || i.status === inquiryStatusFilter;
    return isProd && matchesStatus;
  });

  const randomInquiries = inquiries.filter(i => {
    const isRand = i.type === 'random';
    const matchesStatus = inquiryStatusFilter === 'All' || i.status === inquiryStatusFilter;
    return isRand && matchesStatus;
  });

  // 1. Session Verifying Loading Screen (WHITE THEME)
  if (verifyingSession) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#F8FAFC] text-slate-800">
        <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-md flex items-center justify-center animate-pulse mb-3">
          <FiShield className="text-[#0F4C81] text-2xl animate-spin" />
        </div>
        <h2 className="text-sm font-black tracking-wide text-[#0F4C81]">ASMAS Admin Console</h2>
        <p className="text-xs text-slate-400 mt-1">Verifying secure admin session...</p>
      </div>
    );
  }

  // 2. Unauthenticated Login Screen (ASMAS Full-Background Animated Executive Portal)
  if (!token) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#061D30] p-4 sm:p-6 text-slate-800 relative overflow-hidden">
        {/* Full-Bleed Animated Background Image */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 1.04, opacity: 0 }}
          animate={{ scale: [1.04, 1.1, 1.04], opacity: 1 }}
          transition={{
            opacity: { duration: 0.8, ease: 'easeOut' },
            scale: { duration: 22, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src={adminHeroBg}
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Maritime Navy Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#061D30]/90 via-[#092942]/82 to-[#0E3656]/88 backdrop-blur-[2px]"
        />

        {/* Animated Ambient Copper & Steel Glows */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-28 -left-28 w-[28rem] h-[28rem] rounded-full bg-[#C87943]/20 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -28, 0], y: [0, -22, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-28 -right-28 w-[30rem] h-[30rem] rounded-full bg-[#294F6B]/35 blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-4xl bg-white/95 backdrop-blur-xl rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.45)] border border-white/20 overflow-hidden grid grid-cols-1 md:grid-cols-12"
        >
          {/* Left Brand Panel */}
          <div className="md:col-span-5 bg-gradient-to-br from-[#061D30]/95 via-[#092942]/95 to-[#0E3656]/95 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -right-16 -bottom-16 w-56 h-56 rounded-full border-[14px] border-dashed border-[#C87943]/25"
            />

            <div className="relative z-10">
              <motion.a
                href="/"
                title="Go to ASMAS Trading Website"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 bg-white/95 px-5 py-3 rounded-2xl shadow-md"
              >
                <img
                  src={asmasLogo}
                  alt="ASMAS Trading"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </motion.a>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="mt-8"
              >
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E58E54]">
                  <FiShield size={12} />
                  Muscat · Sohar · GCC
                </span>
                <h1 className="mt-2 font-display text-2xl sm:text-[26px] font-extrabold leading-tight tracking-tight">
                  ASMAS Operations Console
                </h1>
                <p className="mt-2.5 text-xs text-white/75 leading-relaxed">
                  Manage industrial sampling catalogs, review multi-item RFQs, and respond directly to GCC procurement teams.
                </p>
              </motion.div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/10 space-y-2.5 text-xs text-white/85">
              {[
                'Catalog & Technical Spec Management',
                'Multi-Item RFQ & Inquiry Tracking',
                'Direct Email & WhatsApp Dispatch',
              ].map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.25 + idx * 0.08 }}
                  className="flex items-center gap-2"
                >
                  <span className="w-4 h-4 rounded-full bg-[#C87943]/25 text-[#E58E54] inline-flex items-center justify-center shrink-0">
                    <FiCheck size={10} />
                  </span>
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Sign-In Form */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center bg-white"
          >
            <div className="mb-7">
              <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#C87943]">
                SECURE PORTAL
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F172B] tracking-tight">
                Sign in to Admin
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter your administrator credentials to continue
              </p>
            </div>

            {loginError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold flex items-center gap-2">
                <FiAlertCircle className="flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#0F172B]/80 block mb-1.5">
                  Username
                </label>
                <div className="relative">
                  <FiUser
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#294F6B]/60 pointer-events-none"
                  />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="ASMAS-admin"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F172B]/15 focus:border-[#C87943] focus:ring-2 focus:ring-[#C87943]/15 outline-none text-xs bg-[#F8F4ED]/70 focus:bg-white font-medium transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#0F172B]/80 block mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <FiLock
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#294F6B]/60 pointer-events-none"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#0F172B]/15 focus:border-[#C87943] focus:ring-2 focus:ring-[#C87943]/15 outline-none text-xs bg-[#F8F4ED]/70 focus:bg-white font-medium transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F172B] cursor-pointer"
                  >
                    {showPassword ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-[#061D30] to-[#0F4C81] hover:from-[#0F4C81] hover:to-[#C87943] text-white text-xs font-extrabold uppercase tracking-wider shadow-[0_8px_20px_rgba(15,76,129,0.25)] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loginLoading ? (
                  <>
                    <FiRefreshCw className="animate-spin text-sm" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <FiShield size={15} />
                    <span>Sign In to Console</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 text-[11px]">ASMAS Trading LLC</span>
              <a
                href="/"
                className="inline-flex items-center gap-1.5 font-bold text-[#0F4C81] hover:text-[#C87943] transition-colors"
              >
                <span>Return to Public Website</span>
                <FiArrowRight size={12} />
              </a>
            </div>
              </motion.div>
        </motion.div>
      </div>
    );
  }

  // 3. Authenticated Admin Dashboard Layout in PURE WHITE THEME
  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: FiBarChart2, badge: null },
    { id: 'products', label: 'Products Catalog', icon: FiBox, badge: products.length },
    { id: 'product-inquiries', label: 'Product Inquiries', icon: FiMail, badge: productInquiries.length },
    { id: 'random-inquiries', label: 'General Inquiries', icon: FiMessageCircle, badge: randomInquiries.length }
  ];

  return (
    <div className="flex h-screen w-full bg-[#F8F4ED] text-[#0F172B] overflow-hidden font-sans">

      {/* Success Notification */}
      <AnimatePresence>
        {actionSuccessMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-xl flex items-center gap-2 border border-emerald-500"
          >
            <FiCheckCircle size={15} />
            <span>{actionSuccessMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Backdrop */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* SIDEBAR NAVIGATION (ASMAS MARITIME NAVY EXECUTIVE THEME) */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-68 bg-gradient-to-b from-[#061D30] via-[#092942] to-[#061D30] text-white border-r border-white/10 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          mobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar Header with Website Logo */}
        <div className="p-4 sm:p-5 border-b border-white/10">
          <div className="flex items-center justify-between gap-2">
            <a
              href="/"
              title="Go to ASMAS Trading Website"
              className="flex items-center gap-3 group min-w-0"
            >
              <div className="bg-white/95 rounded-xl p-1.5 shadow-sm group-hover:scale-105 transition-transform shrink-0">
                <img
                  src={asmasLogo}
                  alt="ASMAS Trading"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm font-black tracking-wide text-white group-hover:text-[#E58E54] transition-colors truncate">
                  ASMAS TRADING
                </h1>
                <p className="text-[10px] font-bold text-[#E58E54] uppercase tracking-widest truncate">
                  Admin Portal
                </p>
              </div>
            </a>
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden text-white/60 hover:text-white p-1"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3.5 py-5 space-y-1.5">
          <div className="px-3 pb-2 text-[10px] font-black uppercase tracking-[0.18em] text-white/45">
            Management
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ x: isActive ? 0 : 3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#C87943] to-[#D6783D] text-white shadow-[0_6px_18px_rgba(200,121,67,0.35)] font-black'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={16} className={isActive ? 'text-white' : 'text-[#E58E54]'} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black tabular-nums ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-white/80'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Sidebar Footer User Info & Actions */}
        <div className="p-4 border-t border-white/10 space-y-3 bg-black/20">
          <div className="flex items-center gap-2.5 px-1">
            <div className="w-9 h-9 rounded-xl bg-[#C87943]/20 border border-[#C87943]/40 text-[#E58E54] flex items-center justify-center font-bold text-xs shrink-0">
              <FiUser size={15} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">
                {adminUser?.username || 'ASMAS-admin'}
              </p>
              <span className="text-[10px] text-white/55 font-medium truncate block">
                {adminUser?.email || 'Administrator'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 border border-white/10 text-white/90 hover:bg-white/20 text-[11px] font-bold transition-all"
            >
              <FiExternalLink size={12} />
              <span>Live Site</span>
            </a>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/20 border border-rose-400/25 text-rose-200 hover:bg-rose-500/35 hover:text-white text-[11px] font-bold transition-all cursor-pointer"
            >
              <FiLogOut size={12} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden bg-[#F8F4ED]">
        
        {/* Top Header Bar */}
        <header className="h-16 px-4 sm:px-8 bg-white/90 backdrop-blur-md border-b border-[#0F172B]/10 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-[#F4ECE1] hover:bg-[#0F172B] text-[#0F172B] hover:text-white transition-colors"
            >
              <FiMenu size={18} />
            </button>
            <div>
              <span className="text-[10px] font-black text-[#C87943] uppercase tracking-[0.16em]">ADMIN CONSOLE</span>
              <h2 className="text-base sm:text-lg font-black text-[#0F172B] capitalize">
                {activeTab.replace('-', ' ')}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                fetchProducts();
                fetchInquiries();
                showNotification('Data refreshed successfully!');
              }}
              className="p-2.5 rounded-xl bg-[#F4ECE1] hover:bg-[#0F172B] text-[#0F172B] hover:text-white transition-colors cursor-pointer"
              title="Refresh Data"
            >
              <FiRefreshCw size={14} />
            </motion.button>

            {activeTab === 'products' && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#061D30] to-[#0F4C81] hover:from-[#0F4C81] hover:to-[#C87943] text-white text-xs font-black shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <FiPlus size={15} />
                <span className="hidden sm:inline">Add Product</span>
              </motion.button>
            )}
          </div>
        </header>

        {/* Dynamic Content Scroll Area */}
        <main
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain scroll-smooth p-4 sm:p-6 lg:p-8 pb-32 [scrollbar-gutter:stable]"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >

          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 max-w-6xl mx-auto"
            >
              {/* Welcome Operations Banner */}
              <div className="rounded-3xl bg-gradient-to-r from-[#061D30] via-[#092942] to-[#0E3656] text-white p-6 sm:p-7 shadow-[0_14px_36px_rgba(6,29,48,0.18)] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#C87943]/20 blur-2xl"
                />
                <div className="relative z-10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E58E54]">
                    MUSCAT · SOHAR · GCC OPERATIONS
                  </span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                    Welcome back, {adminUser?.username || 'Admin'}
                  </h3>
                  <p className="mt-1 text-xs text-white/75">
                    Monitor live catalog inventory, multi-item RFQs, and customer inquiries from one workspace.
                  </p>
                </div>
                <div className="relative z-10 flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    onClick={() => {
                      setActiveTab('products');
                      setShowAddModal(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C87943] to-[#D6783D] hover:from-[#B25C27] hover:to-[#C87943] text-white text-xs font-extrabold shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <FiPlus size={14} />
                    <span>New Product</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('product-inquiries')}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Review RFQs
                  </button>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  {
                    label: 'Total Products',
                    value: products.length,
                    sub: 'Active in Catalog',
                    subColor: 'text-emerald-600',
                    icon: FiBox,
                    iconBg: 'bg-[#0F4C81]/10 text-[#0F4C81]',
                    targetTab: 'products',
                  },
                  {
                    label: 'Product Inquiries',
                    value: productInquiries.length,
                    sub: 'Direct & Multi-Item RFQs',
                    subColor: 'text-[#C87943]',
                    icon: FiMail,
                    iconBg: 'bg-[#C87943]/15 text-[#C87943]',
                    targetTab: 'product-inquiries',
                  },
                  {
                    label: 'General Inquiries',
                    value: randomInquiries.length,
                    sub: 'Customer Messages',
                    subColor: 'text-indigo-600',
                    icon: FiMessageCircle,
                    iconBg: 'bg-indigo-50 text-indigo-600',
                    targetTab: 'random-inquiries',
                  },
                ].map((kpi, idx) => {
                  const KpiIcon = kpi.icon;
                  return (
                    <motion.button
                      key={kpi.label}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.06 }}
                      whileHover={{ y: -3 }}
                      onClick={() => setActiveTab(kpi.targetTab)}
                      className="text-left bg-white p-5 rounded-2xl border border-[#0F172B]/10 shadow-sm hover:shadow-md hover:border-[#C87943]/45 transition-all flex items-center justify-between cursor-pointer relative overflow-hidden group"
                    >
                      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0F172B] via-[#C87943] to-[#0F172B] scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                      <div>
                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                          {kpi.label}
                        </span>
                        <h3 className="text-3xl font-black text-[#0F172B] mt-1 tabular-nums">
                          {kpi.value}
                        </h3>
                        <p className={`text-[11px] font-bold mt-1 ${kpi.subColor}`}>{kpi.sub}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-2xl ${kpi.iconBg} flex items-center justify-center text-xl`}>
                        <KpiIcon />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Recent Inquiries List */}
              <div className="bg-white p-6 rounded-3xl border border-[#0F172B]/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h4 className="font-black text-[#0F172B] text-sm">Recent Inquiries</h4>
                  <button
                    onClick={() => setActiveTab('product-inquiries')}
                    className="text-xs font-bold text-[#C87943] hover:text-[#0F172B] transition-colors cursor-pointer"
                  >
                    View Inquiries →
                  </button>
                </div>
                {inquiries.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <div className="w-11 h-11 mx-auto rounded-2xl bg-[#F8F4ED] text-[#C87943] flex items-center justify-center">
                      <FiMail size={18} />
                    </div>
                    <p className="text-xs font-semibold text-slate-500">No customer inquiries logged yet.</p>
                    <p className="text-[11px] text-slate-400">New single-item and multi-item RFQs will appear here automatically.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {inquiries.slice(0, 5).map(inq => (
                      <div key={inq.id} className="p-3.5 rounded-2xl bg-[#F8F4ED]/70 border border-[#0F172B]/8 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-bold text-[#0F172B]">{inq.customer_name} ({inq.country || 'Oman'})</p>
                          <p className="text-[11px] text-slate-500">{inq.product_name || inq.subject || 'Inquiry'} • {inq.email}</p>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          inq.status === 'new' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {inq.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* TAB: PRODUCTS CATALOG (WHITE THEME) */}
          {activeTab === 'products' && (
            <div className="space-y-6 max-w-7xl mx-auto pb-28">
              
              {/* Sticky Filter & Search Bar */}
              <div className="sticky top-0 z-20 pb-2 -mt-2 bg-[#F8FAFC]/95 backdrop-blur-md pt-2">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
                  <div className="relative w-full md:w-80">
                    <FiSearch className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="text"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      placeholder="Search products by title, description or code..."
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81] focus:ring-1 focus:ring-[#0F4C81] transition-all"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 touch-pan-x scrollbar-none">
                    {['All', 'Sampling Cans & Bottles', 'Laboratory & Safety Supplies', 'Oil Measurement & Sampling Tools', 'Other products'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setProductCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                          productCategory === cat
                            ? 'bg-[#0F4C81] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Product Cards */}
              {loading ? (
                <div className="py-20 text-center text-xs text-slate-400">Loading catalog...</div>
              ) : filteredProducts.length === 0 ? (
                <div className="bg-white p-12 rounded-3xl text-center border border-slate-200 text-slate-400 text-xs">
                  No products matched your search.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.slug || p.id}
                      className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-44 bg-slate-50 flex items-center justify-center p-4 relative border-b border-slate-100">
                          <img
                            src={p.image}
                            alt={p.title}
                            className="max-h-full max-w-full object-contain"
                            onError={(e) => {
                              e.target.src = 'https://www.asmastrade.com/wp-content/uploads/2019/06/bottel-crates-1-300x300.png';
                            }}
                          />
                          <div className="absolute top-3 left-3 flex flex-col gap-1">
                            {p.isBestSeller && (
                              <span className="px-2 py-0.5 rounded-md bg-[#C9A76A] text-[#0B1528] text-[9px] font-black uppercase shadow-xs">
                                Best Seller
                              </span>
                            )}
                            {p.isFeatured && (
                              <span className="px-2 py-0.5 rounded-md bg-[#0F4C81] text-white text-[9px] font-black uppercase shadow-xs">
                                Featured
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="p-4 space-y-2">
                          <span className="text-[10px] font-bold text-[#C9A76A] uppercase tracking-wider block">
                            {p.category}
                          </span>
                          <h4 className="font-extrabold text-sm text-[#0F4C81] line-clamp-1">{p.title}</h4>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {p.desc || p.description}
                          </p>
                          {p.specs && (
                            <p className="text-[11px] font-medium text-slate-400 line-clamp-1">
                              <strong>Specs:</strong> {p.specs}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400 truncate max-w-[150px]">
                          {p.slug || p.id}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingProduct(p)}
                            className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                            title="Edit"
                          >
                            <FiEdit2 size={13} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.slug || p.id)}
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                            title="Delete"
                          >
                            <FiTrash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: PRODUCT INQUIRIES (WHITE THEME) */}
          {activeTab === 'product-inquiries' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200">
                <span className="text-xs font-black text-[#0F4C81]">Filter Status:</span>
                <div className="flex items-center gap-1.5">
                  {['All', 'new', 'contacted', 'closed'].map(st => (
                    <button
                      key={st}
                      onClick={() => setInquiryStatusFilter(st)}
                      className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-all ${
                        inquiryStatusFilter === st
                          ? 'bg-[#0F4C81] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {productInquiries.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center text-xs text-slate-400 border border-slate-200">
                  No product inquiries logged.
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {productInquiries.map((inq) => (
                    <div key={inq.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                      <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                        <div>
                          <span className="text-[9px] uppercase font-black text-[#C9A76A]">
                            {Array.isArray(inq.items) && inq.items.length > 1 ? `MULTI-ITEM RFQ (${inq.items.length} ITEMS)` : 'PRODUCT INQUIRY'}
                          </span>
                          <h4 className="font-extrabold text-sm text-[#0F4C81]">{inq.product_name || 'Item'}</h4>
                          <p className="text-[11px] text-slate-500">Qty: <strong>{inq.quantity || '1'}</strong></p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                          inq.status === 'new' ? 'bg-amber-100 text-amber-800' : inq.status === 'contacted' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {inq.status}
                        </span>
                      </div>

                      {Array.isArray(inq.items) && inq.items.length > 0 && (
                        <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-200/80 space-y-1.5">
                          <p className="text-[10px] font-black uppercase tracking-wider text-[#0F4C81]">
                            Requested Line Items
                          </p>
                          <div className="divide-y divide-slate-200/70">
                            {inq.items.map((item, idx) => (
                              <div key={`${item.productId || idx}-${idx}`} className="py-1.5 flex items-start justify-between gap-2 text-xs">
                                <div className="min-w-0">
                                  <span className="font-bold text-slate-800">{item.productName}</span>
                                  {item.sku && (
                                    <span className="ml-1.5 font-mono text-[10px] text-slate-500">[{item.sku}]</span>
                                  )}
                                  {item.notes && (
                                    <p className="text-[11px] text-slate-500 mt-0.5">Note: {item.notes}</p>
                                  )}
                                </div>
                                <span className="font-extrabold text-[#0F4C81] shrink-0">× {item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="text-xs space-y-1.5 text-slate-700">
                        <p>👤 <strong>{inq.customer_name}</strong> ({inq.country || 'Oman'})</p>
                        <p>📧 {inq.email}</p>
                        <p>📞 {inq.phone}</p>
                        <div className="mt-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                          <strong>Note:</strong> "{inq.message}"
                        </div>
                      </div>

                      <div className="pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setReplyingInquiry(inq);
                              setReplySubject(`Quotation: ASMAS Trading - ${inq.product_name || 'Product'}`);
                            }}
                            className="px-3 py-1.5 rounded-full bg-[#0F4C81] hover:bg-[#163D63] text-white text-[11px] font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer"
                          >
                            <FiSend size={12} /> Email Reply
                          </button>
                          <a
                            href={`https://api.whatsapp.com/send?phone=${(inq.phone || '').replace(/[^0-9]/g, '')}&text=Hello%20${encodeURIComponent(inq.customer_name)},%20thank%20you%20for%20contacting%20ASMAS%20Trading%20regarding%20${encodeURIComponent(inq.product_name || 'our product')}.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-xs transition-all"
                          >
                            <FiMessageCircle size={12} /> WhatsApp
                          </a>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            onChange={(e) => handleUpdateStatus(inq.id, e.target.value)}
                            className="text-[11px] bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 outline-none font-bold cursor-pointer"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="closed">Closed</option>
                          </select>
                          <button
                            onClick={() => handleDeleteInquiry(inq.id)}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: GENERAL INQUIRIES (WHITE THEME) */}
          {activeTab === 'random-inquiries' && (
            <div className="space-y-6 max-w-7xl mx-auto">
              {randomInquiries.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center text-xs text-slate-400 border border-slate-200">
                  No general customer inquiries logged.
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {randomInquiries.map((inq) => (
                    <div key={inq.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                      <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                        <div>
                          <span className="text-[9px] uppercase font-black text-[#0F4C81]">GENERAL MESSAGE</span>
                          <h4 className="font-extrabold text-sm text-[#0F4C81]">{inq.subject || 'Customer Message'}</h4>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                          inq.status === 'new' ? 'bg-amber-100 text-amber-800' : inq.status === 'contacted' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {inq.status}
                        </span>
                      </div>

                      <div className="text-xs space-y-1.5 text-slate-700">
                        <p>👤 <strong>{inq.customer_name}</strong> ({inq.country || 'Oman'})</p>
                        <p>📧 {inq.email}</p>
                        <p>📞 {inq.phone}</p>
                        <div className="mt-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
                          <strong>Message:</strong> "{inq.message}"
                        </div>
                      </div>

                      <div className="pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setReplyingInquiry(inq);
                              setReplySubject(`RE: ASMAS Trading - ${inq.subject || 'Inquiry'}`);
                            }}
                            className="px-3 py-1.5 rounded-full bg-[#0F4C81] hover:bg-[#163D63] text-white text-[11px] font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer"
                          >
                            <FiSend size={12} /> Email Reply
                          </button>
                          <a
                            href={`https://api.whatsapp.com/send?phone=${(inq.phone || '').replace(/[^0-9]/g, '')}&text=Hello%20${encodeURIComponent(inq.customer_name)},%20regarding%20your%20message%20to%20ASMAS%20Trading.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-xs transition-all"
                          >
                            <FiMessageCircle size={12} /> WhatsApp
                          </a>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            onChange={(e) => handleUpdateStatus(inq.id, e.target.value)}
                            className="text-[11px] bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 outline-none font-bold cursor-pointer"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="closed">Closed</option>
                          </select>
                          <button
                            onClick={() => handleDeleteInquiry(inq.id)}
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </main>
      </div>

      {/* MODAL: ADD PRODUCT (WHITE THEME) */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-xl border border-slate-200 text-left max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-[#C9A76A]">CATALOG RECORD</span>
                <h3 className="font-black text-base text-[#0F4C81]">Add New ASMAS Product</h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-800 font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-3.5">
              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Product Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Stainless Steel Heavy Sampling Can"
                  value={newProduct.title}
                  onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Category *
                </label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({
                    ...newProduct,
                    category: e.target.value,
                    categorySlug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                  })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none font-medium"
                >
                  <option value="Sampling Cans & Bottles">Sampling Cans & Bottles</option>
                  <option value="Laboratory & Safety Supplies">Laboratory & Safety Supplies</option>
                  <option value="Oil Measurement & Sampling Tools">Oil Measurement & Sampling Tools</option>
                  <option value="Other products">Other products</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows="3"
                  placeholder="Enter detailed specifications..."
                  value={newProduct.desc}
                  onChange={(e) => setNewProduct({ ...newProduct, desc: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Specifications
                </label>
                <input
                  type="text"
                  placeholder="e.g. Material: 316 SS; Volume: 1L"
                  value={newProduct.specs}
                  onChange={(e) => setNewProduct({ ...newProduct, specs: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Image URL / Asset Path
                </label>
                <input
                  type="text"
                  placeholder="https://... or leave blank for default"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div className="flex items-center gap-6 py-1">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newProduct.isBestSeller}
                    onChange={(e) => setNewProduct({ ...newProduct, isBestSeller: e.target.checked })}
                    className="rounded text-[#0F4C81]"
                  />
                  <span>Mark as Best Seller</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newProduct.isFeatured}
                    onChange={(e) => setNewProduct({ ...newProduct, isFeatured: e.target.checked })}
                    className="rounded text-[#0F4C81]"
                  />
                  <span>Mark as Featured</span>
                </label>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-[#0F4C81] hover:bg-[#163D63] text-white text-xs font-black uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                >
                  Save Product
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* MODAL: EDIT PRODUCT (WHITE THEME) */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-xl border border-slate-200 text-left max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-[#C9A76A]">UPDATE RECORD</span>
                <h3 className="font-black text-base text-[#0F4C81]">Edit Product Details</h3>
              </div>
              <button
                onClick={() => setEditingProduct(null)}
                className="text-slate-400 hover:text-slate-800 font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateProduct} className="space-y-3.5">
              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Product Title *
                </label>
                <input
                  type="text"
                  required
                  value={editingProduct.title}
                  onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Category *
                </label>
                <select
                  value={editingProduct.category}
                  onChange={(e) => setEditingProduct({
                    ...editingProduct,
                    category: e.target.value,
                    categorySlug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                  })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none font-medium"
                >
                  <option value="Sampling Cans & Bottles">Sampling Cans & Bottles</option>
                  <option value="Laboratory & Safety Supplies">Laboratory & Safety Supplies</option>
                  <option value="Oil Measurement & Sampling Tools">Oil Measurement & Sampling Tools</option>
                  <option value="Other products">Other products</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Description *
                </label>
                <textarea
                  required
                  rows="3"
                  value={editingProduct.desc || editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, desc: e.target.value, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Specifications
                </label>
                <input
                  type="text"
                  value={editingProduct.specs || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, specs: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Image URL / Asset Path
                </label>
                <input
                  type="text"
                  value={editingProduct.image || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div className="flex items-center gap-6 py-1">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProduct.isBestSeller)}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isBestSeller: e.target.checked })}
                    className="rounded text-[#0F4C81]"
                  />
                  <span>Best Seller</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingProduct.isFeatured)}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })}
                    className="rounded text-[#0F4C81]"
                  />
                  <span>Featured</span>
                </label>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-[#0F4C81] hover:bg-[#163D63] text-white text-xs font-black uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* MODAL: DIRECT EMAIL REPLY (WHITE THEME) */}
      {replyingInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-xl border border-slate-200 text-left"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-[#C9A76A]">DIRECT EMAIL REPLY</span>
                <h3 className="font-black text-base text-[#0F4C81]">Reply to {replyingInquiry.customer_name}</h3>
                <p className="text-xs text-slate-400">Recipient: <strong>{replyingInquiry.email}</strong></p>
              </div>
              <button
                onClick={() => setReplyingInquiry(null)}
                className="text-slate-400 hover:text-slate-800 font-bold p-1"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs space-y-1">
              <span className="font-bold text-[#0F4C81]">Inquiry Message:</span>
              <p className="text-slate-600 italic">"{replyingInquiry.message}"</p>
            </div>

            <form onSubmit={handleSendReplyEmail} className="space-y-3.5">
              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={replySubject}
                  onChange={(e) => setReplySubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                  Reply Content *
                </label>
                <textarea
                  required
                  rows="5"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your response, price quotation, or delivery timeline..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 outline-none focus:border-[#0F4C81]"
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={replySending}
                  className="flex-1 py-3 rounded-xl bg-[#0F4C81] hover:bg-[#163D63] text-white text-xs font-black uppercase tracking-wider shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {replySending ? (
                    <>
                      <FiRefreshCw className="animate-spin text-sm" />
                      <span>Sending Email...</span>
                    </>
                  ) : (
                    <>
                      <FiSend size={13} />
                      <span>Send Official Reply</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setReplyingInquiry(null)}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
