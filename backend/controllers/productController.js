import { pool, isConnected } from '../config/db.js';

function formatProductRow(row) {
  return {
    id: row.slug || String(row.id),
    dbId: row.id,
    slug: row.slug || String(row.id),
    title: row.title,
    category: row.category,
    categorySlug: row.category_slug || row.categorySlug || (row.category ? row.category.toLowerCase().replace(/[^a-z0-9]+/g, '-') : ''),
    desc: row.desc || row.description || '',
    description: row.desc || row.description || '',
    specs: row.specs || '',
    image: row.image,
    isBestSeller: Boolean(row.is_bestseller || row.is_best_seller || row.isBestSeller),
    isFeatured: Boolean(row.is_featured || row.isFeatured)
  };
}

// GET all products
export async function getProducts(req, res) {
  try {
    const { category, search } = req.query;

    if (!isConnected || !pool) {
      return res.status(503).json({ success: false, message: 'Database service unavailable' });
    }

    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category && category !== 'All') {
      query += ' AND (category = ? OR category_slug = ?)';
      params.push(category, category);
    }
    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ? OR `desc` LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    query += ' ORDER BY id DESC';

    const [rows] = await pool.query(query, params);
    const formatted = rows.map(formatProductRow);
    return res.json({ success: true, count: formatted.length, data: formatted, products: formatted });
  } catch (err) {
    console.error('Error fetching products:', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch products' });
  }
}

// GET single product by ID or Slug
export async function getProductById(req, res) {
  try {
    const { id } = req.params;

    if (!isConnected || !pool) {
      return res.status(503).json({ success: false, message: 'Database service unavailable' });
    }

    const [rows] = await pool.query('SELECT * FROM products WHERE id = ? OR slug = ?', [id, id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    const formatted = formatProductRow(rows[0]);
    return res.json({ success: true, data: formatted, product: formatted });
  } catch (err) {
    console.error('Error fetching product:', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch product' });
  }
}

// POST create new product (Admin)
export async function createProduct(req, res) {
  try {
    const { title, category, categorySlug, desc, specs, image, isBestSeller, isFeatured } = req.body;

    if (!title || !category || !desc) {
      return res.status(400).json({ success: false, message: 'Title, category, and description are required' });
    }

    if (!isConnected || !pool) {
      return res.status(503).json({ success: false, message: 'Database service unavailable' });
    }

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Date.now();
    const catSlug = categorySlug || category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const imageUrl = image || 'https://www.asmastrade.com/wp-content/uploads/2019/06/bottel-crates-1-300x300.png';

    await pool.query(
      `INSERT INTO products (slug, title, category, category_slug, \`desc\`, specs, image, is_bestseller, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [slug, title, category, catSlug, desc, specs || '', imageUrl, isBestSeller ? 1 : 0, isFeatured ? 1 : 0]
    );

    const newProduct = {
      id: slug,
      slug,
      title,
      category,
      categorySlug: catSlug,
      desc,
      description: desc,
      specs: specs || '',
      image: imageUrl,
      isBestSeller: Boolean(isBestSeller),
      isFeatured: Boolean(isFeatured)
    };

    return res.status(201).json({ success: true, message: 'Product added successfully', data: newProduct });
  } catch (err) {
    console.error('Error creating product:', err.message);
    res.status(500).json({ success: false, message: 'Failed to create product' });
  }
}

// PUT update product (Admin)
export async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { title, category, categorySlug, desc, specs, image, isBestSeller, isFeatured } = req.body;

    if (!isConnected || !pool) {
      return res.status(503).json({ success: false, message: 'Database service unavailable' });
    }

    await pool.query(
      `UPDATE products SET title=?, category=?, category_slug=?, \`desc\`=?, specs=?, image=?, is_bestseller=?, is_featured=?
       WHERE id=? OR slug=?`,
      [title, category, categorySlug, desc, specs, image, isBestSeller ? 1 : 0, isFeatured ? 1 : 0, id, id]
    );

    return res.json({ success: true, message: 'Product updated successfully' });
  } catch (err) {
    console.error('Error updating product:', err.message);
    res.status(500).json({ success: false, message: 'Failed to update product' });
  }
}

// DELETE product (Admin)
export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    if (!isConnected || !pool) {
      return res.status(503).json({ success: false, message: 'Database service unavailable' });
    }

    await pool.query('DELETE FROM products WHERE id = ? OR slug = ?', [id, id]);
    return res.json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Error deleting product:', err.message);
    res.status(500).json({ success: false, message: 'Failed to delete product' });
  }
}
