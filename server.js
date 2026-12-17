import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, HERO_SLIDES, PRODUCTS } from './frontend/src/data/catalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 5173;
const isProduction = process.env.NODE_ENV === 'production';

const inquiriesStore = [];

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '100kb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'asmas-trading-api' });
  });

  // Dynamic Hero Slides endpoint
  app.get('/api/hero-slides', (_req, res) => {
    res.json({ slides: HERO_SLIDES });
  });

  // Dynamic Categories endpoint
  app.get('/api/categories', (_req, res) => {
    res.json({ categories: CATEGORIES });
  });

  // Dynamic Products endpoint with optional category / bestSeller / featured / q query filters
  app.get('/api/products', (req, res) => {
    const { category, bestSeller, featured, q } = req.query;
    let filtered = [...PRODUCTS];

    if (typeof category === 'string' && category.trim() && category !== 'all') {
      const normalized = category.trim().toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.categoryId.toLowerCase() === normalized ||
          item.categoryName.toLowerCase().replace(/\s+/g, '-') === normalized,
      );
    }

    if (bestSeller === 'true') {
      filtered = filtered.filter((item) => item.isBestSeller);
    }

    if (featured === 'true') {
      filtered = filtered.filter((item) => item.isFeatured);
    }

    if (typeof q === 'string' && q.trim()) {
      const term = q.trim().toLowerCase();
      filtered = filtered.filter((item) => {
        const haystack = `${item.name} ${item.sku} ${item.certification} ${item.categoryName} ${item.shortDescription}`.toLowerCase();
        return haystack.includes(term);
      });
    }

    res.json({ products: filtered, total: filtered.length });
  });

  // Single product detail endpoint
  app.get('/api/products/:slug', (req, res) => {
    const product = PRODUCTS.find(
      (item) => item.slug === req.params.slug || item.id === req.params.slug,
    );
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json({ product });
  });

  // Quote & Contact Inquiry submission endpoint with validation
  app.post('/api/inquiries', (req, res) => {
    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : 'General Inquiry';
    const productId = typeof body.productId === 'string' ? body.productId.trim() : undefined;
    const quantity = typeof body.quantity === 'string' ? body.quantity.trim() : undefined;
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ error: 'Please provide your full name (2–120 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please provide a valid business email address.' });
      return;
    }
    if (message.length < 5 || message.length > 2000) {
      res.status(400).json({ error: 'Please include brief details about your requirements.' });
      return;
    }

    const referenceId = `ASM-${new Date().getFullYear()}-${String(1000 + inquiriesStore.length + 1)}`;
    const receivedAt = new Date().toISOString();

    inquiriesStore.push({
      name,
      company,
      email,
      phone,
      subject,
      productId,
      quantity,
      message,
      referenceId,
      receivedAt,
    });

    res.status(201).json({
      success: true,
      referenceId,
      receivedAt,
      message: 'Thank you. Our Muscat trading desk has received your request and will respond within 1 business day (Sun–Thu, 9 AM – 5 PM GST).',
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, () => {
    console.log(`ASMAS Trading server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
