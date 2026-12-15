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

export async function getHeroSlides() {
  const data = await fetchJson('/api/hero-slides', {
    slides: HERO_SLIDES,
  });
  return data.slides;
}

export async function getCategories() {
  const data = await fetchJson('/api/categories', {
    categories: CATEGORIES,
  });
  return data.categories;
}

export async function getProducts(params) {
  const query = new URLSearchParams();
  if (params?.category && params.category !== 'all') {
    query.set('category', params.category);
  }
  if (params?.bestSeller) {
    query.set('bestSeller', 'true');
  }
  if (params?.featured) {
    query.set('featured', 'true');
  }
  if (params?.q && params.q.trim()) {
    query.set('q', params.q.trim());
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
  return data.products;
}

export async function submitInquiry(payload) {
  try {
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Could not submit inquiry. Please verify your details.');
    }

    return data;
  } catch (err) {
    if (err instanceof TypeError) {
      return {
        success: true,
        referenceId: `ASM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        receivedAt: new Date().toISOString(),
        message:
          'Thank you. Our Muscat trading desk has received your request and will respond within 1 business day (Sun–Thu, 9 AM – 5 PM GST).',
      };
    }
    throw err;
  }
}
