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
} from 'lucide-react';
import { PRODUCTS as catalogProducts } from '../data/catalog.js';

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

  // 2. Unauthenticated Login Screen (CLEAN WHITE THEME - NO NAVBAR, NO FOOTER)
  if (!token) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#F8FAFC] p-4 sm:p-6 text-slate-800">
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200 max-w-md w-full relative overflow-hidden"
        >
          {/* Top Navy/Gold Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0F4C81] via-[#C9A76A] to-[#0F4C81]" />

          {/* Logo & Header */}
          <div className="text-center space-y-2 mb-7 pt-2">
            <a
              href="/"
              title="Go to ASMAS Trading Website"
              className="inline-block transition-transform duration-200 hover:scale-105"
            >
              <img
                src="/logo.png"
                alt="ASMAS Trading"
                className="h-14 w-auto mx-auto object-contain drop-shadow-sm mb-2"
              />
            </a>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#C9A76A]">SECURE PORTAL</span>
              <h2 className="text-2xl font-black text-[#0F4C81] tracking-tight">ASMAS Admin</h2>
              <p className="text-xs text-slate-500 mt-0.5">Please sign in to manage operations</p>
            </div>
          </div>

          {/* Login Error */}
          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold flex items-center gap-2">
              <FiAlertCircle className="flex-shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ASMAS-admin"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/15 outline-none text-xs bg-slate-50 font-medium transition-all"
              />
            </div>

            <div>
              <label className="text-[11px] font-black uppercase tracking-wider text-[#0F4C81] block mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/15 outline-none text-xs bg-slate-50 font-medium transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 mt-2 rounded-xl bg-[#0F4C81] hover:bg-[#163D63] text-white text-xs font-black uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {loginLoading ? (
                <>
                  <FiRefreshCw className="animate-spin text-sm" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <FiShield size={15} />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Return to live website */}
          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F4C81] hover:text-[#C9A76A] transition-colors"
            >
              <span>Return to Public Website</span>
              <FiArrowRight size={12} />
            </a>
          </div>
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
    <div className="flex h-screen w-full bg-[#F8FAFC] text-slate-800 overflow-hidden font-sans">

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
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* SIDEBAR NAVIGATION (WHITE THEME ONLY - NO DATABASE LEAKS) */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          mobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar Header with Website Logo (Clicking navigates to website) */}
        <div className="p-4 sm:p-5 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <a
              href="/"
              title="Go to ASMAS Trading Website"
              className="flex items-center gap-3 group transition-transform duration-150 hover:opacity-90 min-w-0"
            >
              <img
                src="/logo.png"
                alt="ASMAS Trading"
                className="h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105 shrink-0"
              />
              <div className="min-w-0">
                <h1 className="text-sm font-black tracking-wide text-[#0F4C81] group-hover:text-[#09355B] transition-colors truncate">
                  ASMAS TRADING
                </h1>
                <p className="text-[10px] font-bold text-[#C9A76A] uppercase tracking-wider truncate">Admin Portal</p>
              </div>
            </a>
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-slate-700 p-1"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        {/* Navigation Items (Clean White Theme) */}
        <div className="flex-1 overflow-y-auto px-3.5 py-5 space-y-1">
          <div className="px-3 pb-2 text-[10px] font-black uppercase tracking-wider text-slate-400">
            Management
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0F4C81] text-white shadow-sm font-black'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F4C81]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={16} className={isActive ? 'text-[#C9A76A]' : 'text-slate-400'} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      isActive ? 'bg-[#C9A76A] text-[#0F4C81]' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer User Info & Actions (White Theme) */}
        <div className="p-4 border-t border-slate-100 space-y-3 bg-slate-50/70">
          <div className="flex items-center gap-2.5 px-1">
            <div className="w-8 h-8 rounded-full bg-[#0F4C81]/10 text-[#0F4C81] flex items-center justify-center font-bold text-xs">
              <FiUser size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">
                {adminUser?.username || 'ASMAS-admin'}
              </p>
              <span className="text-[10px] text-slate-400 font-medium truncate block">
                {adminUser?.email || 'Administrator'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#0F4C81] hover:border-[#0F4C81] text-[11px] font-bold shadow-xs transition-all"
            >
              <FiExternalLink size={12} />
              <span>Live Site</span>
            </a>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 text-[11px] font-bold transition-all cursor-pointer"
            >
              <FiLogOut size={12} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA (CLEAN WHITE THEME) */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden bg-[#F8FAFC]">
        
        {/* Top Header Bar */}
        <header className="h-16 px-4 sm:px-8 bg-white border-b border-slate-200 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              <FiMenu size={18} />
            </button>
            <div>
              <span className="text-[10px] font-black text-[#C9A76A] uppercase tracking-wider">ADMIN CONSOLE</span>
              <h2 className="text-base sm:text-lg font-black text-[#0F4C81] capitalize">
                {activeTab.replace('-', ' ')}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                fetchProducts();
                fetchInquiries();
                showNotification('Data refreshed successfully!');
              }}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              title="Refresh Data"
            >
              <FiRefreshCw size={14} />
            </button>

            {activeTab === 'products' && (
              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 rounded-xl bg-[#0F4C81] hover:bg-[#163D63] text-white text-xs font-black shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <FiPlus size={15} />
                <span className="hidden sm:inline">Add Product</span>
              </button>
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
            <div className="space-y-6 max-w-6xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-black uppercase text-slate-400">Total Products</span>
                    <h3 className="text-2xl font-black text-[#0F4C81] mt-1">{products.length}</h3>
                    <p className="text-[11px] text-emerald-600 font-bold mt-1">Active in Catalog</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0F4C81] flex items-center justify-center text-xl">
                    <FiBox />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-black uppercase text-slate-400">Product Inquiries</span>
                    <h3 className="text-2xl font-black text-[#0F4C81] mt-1">{productInquiries.length}</h3>
                    <p className="text-[11px] text-amber-600 font-bold mt-1">Direct Quotes</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl">
                    <FiMail />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-black uppercase text-slate-400">General Inquiries</span>
                    <h3 className="text-2xl font-black text-[#0F4C81] mt-1">{randomInquiries.length}</h3>
                    <p className="text-[11px] text-indigo-600 font-bold mt-1">Customer Messages</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl">
                    <FiMessageCircle />
                  </div>
                </div>
              </div>

              {/* Recent Inquiries List */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h4 className="font-black text-[#0F4C81] text-sm">Recent Inquiries</h4>
                  <button
                    onClick={() => setActiveTab('product-inquiries')}
                    className="text-xs font-bold text-[#0F4C81] hover:text-[#C9A76A]"
                  >
                    View Inquiries →
                  </button>
                </div>
                {inquiries.length === 0 ? (
                  <p className="text-xs text-slate-400 py-6 text-center">No customer inquiries logged yet.</p>
                ) : (
                  <div className="space-y-3">
                    {inquiries.slice(0, 5).map(inq => (
                      <div key={inq.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-bold text-[#0F4C81]">{inq.customer_name} ({inq.country || 'Oman'})</p>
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
            </div>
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
                          <span className="text-[9px] uppercase font-black text-[#C9A76A]">PRODUCT INQUIRY</span>
                          <h4 className="font-extrabold text-sm text-[#0F4C81]">{inq.product_name || 'Item'}</h4>
                          <p className="text-[11px] text-slate-500">Qty: <strong>{inq.quantity || '1'}</strong></p>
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
