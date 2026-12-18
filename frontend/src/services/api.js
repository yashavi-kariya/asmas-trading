import { CATEGORIES, HERO_SLIDES, PRODUCTS } from '../data/catalog.js';

async function fetchJson(url, fallback) {
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch {
    return fallback;
  }
}

const CATEGORY_SLUG_MAP = {
  'sampling-cans-bottles': 'cat-sampling-cans-bottles',
  'oil-mesurement-sampling-tools': 'cat-oil-measurement',
  'oil-measurement-tools': 'cat-oil-measurement',
  'laboratory-safety-supplies': 'cat-lab-safety',
  'lab-safety-supplies': 'cat-lab-safety',
  'other-products': 'cat-dg-packaging',
  'dg-packaging-seals': 'cat-dg-packaging',
};

const REVERSE_CATEGORY_MAP = {
  'cat-sampling-cans-bottles': 'sampling-cans-bottles',
  'cat-oil-measurement': 'oil-mesurement-sampling-tools',
  'cat-lab-safety': 'laboratory-safety-supplies',
  'cat-dg-packaging': 'other-products',
};

function parseSpecs(specs) {
  if (Array.isArray(specs)) return specs;
  if (typeof specs !== 'string' || !specs.trim()) return [];
  return specs
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part, idx) => {
      const colonIdx = part.indexOf(':');
      if (colonIdx > 0) {
        return {
          label: part.slice(0, colonIdx).trim(),
          value: part.slice(colonIdx + 1).trim(),
        };
      }
      return { label: `Spec ${idx + 1}`, value: part };
    });
}

function normalizeProduct(item, index = 0) {
  const name = item.name || item.title || 'Industrial Supply Item';
  const slug = item.slug || String(item.id || `item-${index + 1}`);
  const rawCatSlug = item.categorySlug || item.category_slug || '';
  const categoryId =
    item.categoryId ||
    CATEGORY_SLUG_MAP[rawCatSlug] ||
    (rawCatSlug ? `cat-${rawCatSlug}` : 'cat-dg-packaging');
  const shortDescription = item.shortDescription || item.desc || item.description || '';

  return {
    ...item,
    id: item.id || slug,
    slug,
    name,
    categoryId,
    categoryName: item.categoryName || item.category || 'Industrial Supplies',
    shortDescription,
    fullDescription: item.fullDescription || shortDescription,
    rating: typeof item.rating === 'number' ? item.rating : 4.8,
    reviewCount: typeof item.reviewCount === 'number' ? item.reviewCount : 36,
    sku: item.sku || `ASM-${slug.slice(0, 6).toUpperCase().replace(/[^A-Z0-9]/g, '') || String(index + 101)}`,
    certification: item.certification || 'ISO 9001 · GCC Ready',
    moq: item.moq || 'Contact for MOQ',
    leadTime: item.leadTime || '2–5 Business Days',
    isBestSeller: Boolean(item.isBestSeller ?? item.is_bestseller),
    isFeatured: Boolean(item.isFeatured ?? item.is_featured),
    badge: item.badge || (item.isBestSeller ? 'Best Seller' : item.isFeatured ? 'Featured' : undefined),
    specs: parseSpecs(item.specs),
  };
}

export async function getHeroSlides() {
  return HERO_SLIDES;
}

export async function getCategories() {
  return CATEGORIES;
}

export async function getProducts(params) {
  const query = new URLSearchParams();
  if (params?.category && params.category !== 'all') {
    const backendCategory = REVERSE_CATEGORY_MAP[params.category] || params.category;
    query.set('category', backendCategory);
  }
  if (params?.q && params.q.trim()) {
    query.set('search', params.q.trim());
  }
  const qs = query.toString();
  const url = qs ? `/api/products?${qs}` : '/api/products';

  const fallbackProducts = PRODUCTS.filter((item) => {
    if (params?.category && params.category !== 'all') {
      const normalized = params.category.toLowerCase();
      if (
        item.categoryId.toLowerCase() !== normalized &&
        item.categoryName.toLowerCase().replace(/\s+/g, '-') !== normalized
      ) {
        return false;
      }
    }
    if (params?.bestSeller && !item.isBestSeller) return false;
    if (params?.featured && !item.isFeatured) return false;
    if (params?.q && params.q.trim()) {
      const term = params.q.trim().toLowerCase();
      const haystack = `${item.name} ${item.sku} ${item.certification} ${item.categoryName} ${item.shortDescription}`.toLowerCase();
      if (!haystack.includes(term)) return false;
    }
    return true;
  });

  const data = await fetchJson(url, {
    products: fallbackProducts,
  });

  const rawProducts = data.products || data.data || fallbackProducts;
  let products = rawProducts.map((item, idx) => normalizeProduct(item, idx));
  if (params?.bestSeller) {
    products = products.filter((item) => item.isBestSeller);
  }
  if (params?.featured) {
    products = products.filter((item) => item.isFeatured);
  }
  return products;
}

export async function submitInquiry(payload) {
  const companyLine = payload.company?.trim() ? `Company: ${payload.company.trim()}\n` : '';
  const items = Array.isArray(payload.items) && payload.items.length > 0
    ? payload.items.map((item) => ({
        productId: item.productId || item.id || item.slug || '',
        productName: item.productName || item.name || item.title || 'Industrial Item',
        sku: item.sku || '',
        quantity: Math.max(1, parseInt(item.quantity, 10) || 1),
        notes: item.notes?.trim() || '',
      }))
    : undefined;

  const body = {
    type: items || payload.productId ? 'product' : 'random',
    productId: payload.productId || undefined,
    productName:
      payload.productName ||
      (payload.subject?.startsWith('Quote Request: ')
        ? payload.subject.replace('Quote Request: ', '')
        : undefined),
    customerName: (payload.customerName ?? payload.name ?? '').trim(),
    email: (payload.email ?? '').trim(),
    phone: payload.phone?.trim() || 'Not provided',
    country: payload.country?.trim() || 'Oman',
    quantity: payload.quantity?.trim() || undefined,
    items,
    subject: payload.subject?.trim() || (items ? `Multi-Item RFQ (${items.length} Products)` : 'General Inquiry'),
    message: `${companyLine}${(payload.message ?? '').trim()}`,
  };

  let response;
  try {
    response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Unable to reach the backend server. Please ensure the backend is running on port 5003.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      data.message || data.error || `Could not submit inquiry (HTTP ${response.status}). Please verify your details.`,
    );
  }

  return {
    ...data,
    referenceId:
      data.referenceId ||
      (data.inquiryId
        ? `ASM-${new Date().getFullYear()}-${String(data.inquiryId).padStart(4, '0')}`
        : `ASM-${new Date().getFullYear()}-REQ`),
    receivedAt: data.receivedAt || new Date().toISOString(),
  };
}
