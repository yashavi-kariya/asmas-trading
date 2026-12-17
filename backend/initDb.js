import { pool } from './config/db.js';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

export const memoryStore = {
  products: [
    {
      id: 'bottels-crates',
      slug: 'bottels-crates',
      title: 'Bottels Crates',
      category: 'Oil Measurement & Sampling Tools',
      categorySlug: 'oil-mesurement-sampling-tools',
      desc: 'Heavy duty crates designed for secure storage and transit of sampling glass and metal bottles.',
      specs: 'Material: High-Density Polyethylene; Capacity: 6 - 12 Bottles; Heavy Duty',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/bottel-crates-1-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'clear-white-thick-poly-bags',
      slug: 'clear-white-thick-poly-bags',
      title: 'Clear & White Thick Poly Bags',
      category: 'Other products',
      categorySlug: 'other-products',
      desc: 'Heavy-duty clear and white polyethylene sample protection bags resistant to mild chemical spills.',
      specs: 'Thickness: 100-150 Micron; Leak-Proof Seals; Solvent Resistant',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/poly-bags_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: false
    },
    {
      id: 'clear-and-amber-glass-bottles-with-caps',
      slug: 'clear-and-amber-glass-bottles-with-caps',
      title: 'Clear and Amber Glass Bottles with Caps',
      category: 'Sampling Cans & Bottles',
      categorySlug: 'sampling-cans-bottles',
      desc: 'Boston round clear and UV-protective amber glass bottles with Teflon-lined leakproof caps.',
      specs: 'Capacity: 125ml, 250ml, 500ml, 1000ml; Material: Borosilicate Glass',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/winchester_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'customised-metal-or-plastic-caps',
      slug: 'customised-metal-or-plastic-caps',
      title: 'Customised Metal or Plastic Caps',
      category: 'Other products',
      categorySlug: 'other-products',
      desc: 'Custom engineered metal and plastic closures with tamper-evident seals for industrial containers.',
      specs: 'Material: Aluminum & HDPE Plastic; Liners: PTFE / Polycone',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/metal-caps_asmas-300x300.png',
      isBestSeller: false,
      isFeatured: false
    },
    {
      id: 'dipping-tapes-accs',
      slug: 'dipping-tapes-accs',
      title: 'Dipping Tapes & Accs.',
      category: 'Oil Measurement & Sampling Tools',
      categorySlug: 'oil-mesurement-sampling-tools',
      desc: 'Precision oil dipping tapes, brass weights, grounding cables, and accessories for tank gauging.',
      specs: 'Tape Lengths: 10m, 15m, 20m, 30m; Frame: Stainless Steel & Brass Weights',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/dipping-taps-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'draeger-tubes',
      slug: 'draeger-tubes',
      title: 'Draeger Tubes',
      category: 'Laboratory & Safety Supplies',
      categorySlug: 'laboratory-safety-supplies',
      desc: 'Gas detection tubes for accurate spot measurements of hazardous gases and chemical vapors.',
      specs: 'Gases: H2S, CO, Benzene, Hydrocarbons; Fast Readout',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/dragger-tube_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: false
    },
    {
      id: 'epoxy-coated-containers',
      slug: 'epoxy-coated-containers',
      title: 'Epoxy Coated Containers',
      category: 'Other products',
      categorySlug: 'other-products',
      desc: 'Chemical-resistant epoxy phenolic lined internal containers for jet fuel and solvent sampling.',
      specs: 'Internal Coating: Epoxy Phenolic; Volumes: 1L, 5L, 25L',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/Epoxy-containers_asmas-300x300.png',
      isBestSeller: false,
      isFeatured: false
    },
    {
      id: 'gas-monitors',
      slug: 'gas-monitors',
      title: 'Gas Monitors',
      category: 'Laboratory & Safety Supplies',
      categorySlug: 'laboratory-safety-supplies',
      desc: 'Portable and fixed single/multi-gas monitors for personal safety in hazardous oil and gas zones.',
      specs: 'Certification: ATEX / IECEx; Sensors: O2, LEL, H2S, CO',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/gas-monitor_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'gas-sampling-bottles',
      slug: 'gas-sampling-bottles',
      title: 'Gas Sampling Bottles',
      category: 'Sampling Cans & Bottles',
      categorySlug: 'sampling-cans-bottles',
      desc: 'Double-ended stainless steel pressure cylinders for LPG and hydrocarbon gas sampling.',
      specs: 'Pressure Rating: 1800 PSI / 3000 PSI; Material: 316L SS',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/gas_sampling_bomb_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'glass-thermometers',
      slug: 'glass-thermometers',
      title: 'Glass Thermometers',
      category: 'Oil Measurement & Sampling Tools',
      categorySlug: 'oil-mesurement-sampling-tools',
      desc: 'ASTM precision glass thermometers for petroleum testing, tank temperature readings, and field laboratory use.',
      specs: 'ASTM Specifications: 12C, 59C, 63C; Liquid-in-Glass Precision Calibration',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/thermometer-1-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'glassware-plasticware',
      slug: 'glassware-plasticware',
      title: 'Glassware & Plasticware',
      category: 'Laboratory & Safety Supplies',
      categorySlug: 'laboratory-safety-supplies',
      desc: 'Certified laboratory glassware, beakers, graduated cylinders, and volumetric plasticware.',
      specs: 'Material: Borosilicate 3.3 Glass / PMP Plastic',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/glassware_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: false
    },
    {
      id: 'hydrometers',
      slug: 'hydrometers',
      title: 'Hydrometers',
      category: 'Oil Measurement & Sampling Tools',
      categorySlug: 'oil-mesurement-sampling-tools',
      desc: 'ASTM API gravity hydrometers for petroleum density, specific gravity, and API degree determination.',
      specs: 'ASTM Series: 1H to 10H, L50H; Calibrated Temp: 15°C / 60°F',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/hydrometer_asmas-1-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'iata-cans-and-drums',
      slug: 'iata-cans-and-drums',
      title: 'UN Approved IATA Cans & Steel Tight Head Drum',
      category: 'Sampling Cans & Bottles',
      categorySlug: 'sampling-cans-bottles',
      desc: 'UN 1 TIGHT HEAD STEEL DRUM. Manufactured in accordance with UN packaging specification, directive 94/62/EC. Tested for Packaging Groups I, II, III.',
      specs: 'Volumes: 1L, 5L, 11L, 25L; UN Codes: 1A1/X/500, 1A1/X/250, 1A1/X/400; Closures: G2 & G 3/4 Tri-Sure steel closures',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/IATA-CANS_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'instrinsically-safe-smartphones',
      slug: 'instrinsically-safe-smartphones',
      title: 'Intrinsically Safe Smartphones',
      category: 'Laboratory & Safety Supplies',
      categorySlug: 'laboratory-safety-supplies',
      desc: 'ATEX Zone 1/21 and Zone 2/22 certified explosion-proof smartphones for hazardous refinery operations.',
      specs: 'ATEX Zone 1/21 & Zone 2/22; IP68 Rugged Waterproof & Dustproof',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/instrically-safe-smartphones_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'metal-containers-with-closures',
      slug: 'metal-containers-with-closures',
      title: 'Metal Containers with Closures',
      category: 'Sampling Cans & Bottles',
      categorySlug: 'sampling-cans-bottles',
      desc: 'Rectangular tinplate cans from 1L to 5L with airtight screw caps and inner plastic plugs.',
      specs: 'Capacity: 1L, 2.5L, 5L; Material: Tinplate Steel',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/rectangularcans_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'plastic-metal-seals',
      slug: 'plastic-metal-seals',
      title: 'Plastic & Metal Seals',
      category: 'Other products',
      categorySlug: 'other-products',
      desc: 'Tamper-evident pull-tight plastic seals and bolt metal security seals for sample transit protection.',
      specs: 'Numbered Barcodes; Material: Polypropylene & Galvanized Steel',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/plastic-metal-seal_asmas-300x300.png',
      isBestSeller: false,
      isFeatured: false
    },
    {
      id: 'quick-connectors-for-gas-sampling',
      slug: 'quick-connectors-for-gas-sampling',
      title: 'Quick Connectors for Gas Sampling',
      category: 'Other products',
      categorySlug: 'other-products',
      desc: 'Quick-release stainless steel couplings for leakproof gas sampling hose connections.',
      specs: 'Material: 316 Stainless Steel; Pressure: up to 5000 PSI',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/gas-sample_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: false
    },
    {
      id: 'rubber-silicone-septas',
      slug: 'rubber-silicone-septas',
      title: 'Rubber/Silicone Septas',
      category: 'Other products',
      categorySlug: 'other-products',
      desc: 'High temperature PTFE / Silicone rubber septa for GC chromatography vials and sampling ports.',
      specs: 'Temperature Rating: up to 250°C; Diameters: 9mm, 11mm, 20mm',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/septas_asmas-300x300.png',
      isBestSeller: false,
      isFeatured: false
    },
    {
      id: 'safety-gloves',
      slug: 'safety-gloves',
      title: 'Safety Gloves',
      category: 'Laboratory & Safety Supplies',
      categorySlug: 'laboratory-safety-supplies',
      desc: 'Chemical resistant nitrile, neoprene, and thermal protective safety gloves for laboratory operators.',
      specs: 'EN 374 Chemical Protection; EN 388 Mechanical Resistance',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/safety-glows_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: false
    },
    {
      id: 'sample-labels',
      slug: 'sample-labels',
      title: 'Sample Labels',
      category: 'Other products',
      categorySlug: 'other-products',
      desc: 'Solvent and weather resistant self-adhesive sample identification labels for field sampling.',
      specs: 'Waterproof & Oil-Resistant Synthetic Paper',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/sample-labels_asmas-300x300.png',
      isBestSeller: false,
      isFeatured: false
    },
    {
      id: 'ss-sampling-grabbers',
      slug: 'ss-sampling-grabbers',
      title: 'SS Sampling Grabbers',
      category: 'Oil Measurement & Sampling Tools',
      categorySlug: 'oil-mesurement-sampling-tools',
      desc: 'Stainless steel zone sampler grabbers and running samplers for deep-tank hydrocarbon extraction.',
      specs: 'Material: 316 Stainless Steel; Capacity: 500ml / 1000ml',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/ss-grabbers-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'thermoprobes',
      slug: 'thermoprobes',
      title: 'Thermoprobes',
      category: 'Oil Measurement & Sampling Tools',
      categorySlug: 'oil-mesurement-sampling-tools',
      desc: 'Intrinsically safe digital electronic gauging thermometers for storage tanks and custody transfer.',
      specs: 'Accuracy: +/- 0.1°C; Intrinsic Safety Certification',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/thermoprobs-1-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'transformer-oil-sampling-instruments-tosin-kit-accessories',
      slug: 'transformer-oil-sampling-instruments-tosin-kit-accessories',
      title: 'TRANSFORMER OIL SAMPLING INSTRUMENTS (TOSIN) KIT & ACCESSORIES',
      category: 'Oil Measurement & Sampling Tools',
      categorySlug: 'oil-mesurement-sampling-tools',
      desc: 'Professional grade TOSIN kit for accurate transformer oil extraction, DGA testing, and syringe sampling.',
      specs: 'Includes 50ml Glass Syringes, 3-Way Stopcocks, Carrying Case',
      image: 'https://www.asmastrade.com/wp-content/uploads/2020/06/TRANSFORMER-OIL-SAMPLING-INSTRUMENTS-300x300.png',
      isBestSeller: true,
      isFeatured: true
    },
    {
      id: 'water-oil-finding-pastes',
      slug: 'water-oil-finding-pastes',
      title: 'Water & Oil Finding Pastes',
      category: 'Other products',
      categorySlug: 'other-products',
      desc: 'Kolor Kut water finding and modified gas/oil gauging indication pastes for tank depth testing.',
      specs: 'Color Change: Brown to Bright Red on water contact',
      image: 'https://www.asmastrade.com/wp-content/uploads/2019/06/oil-paste_asmas-300x300.png',
      isBestSeller: true,
      isFeatured: false
    }
  ],
  inquiries: []
};

export async function initDb() {
  if (!pool) {
    console.log('⚡ MySQL pool not configured.');
    return;
  }

  let connection = null;
  try {
    connection = await pool.getConnection();
    console.log('🟢 Initializing MySQL Schema and Tables...');

    // 1. Create admin_users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        email VARCHAR(255) DEFAULT 'testing123@gmail.com',
        role VARCHAR(50) DEFAULT 'admin',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    try {
      await connection.query('ALTER TABLE admin_users MODIFY COLUMN email VARCHAR(255) DEFAULT "testing123@gmail.com"');
    } catch (e) {}

    // Sync admin user password & email from process.env
    const adminUsername = (process.env.ADMIN_USERNAME || 'ASMAS-admin').trim();
    const adminPassword = (process.env.ADMIN_PASSWORD || 'Admin@asmas123').trim();
    const adminEmail = (process.env.ADMIN_EMAIL || 'testing123@gmail.com').trim();
    const hashedPass = await bcrypt.hash(adminPassword, 10);

    const [rows] = await connection.query('SELECT * FROM admin_users WHERE username = ?', [adminUsername]);
    if (rows.length === 0) {
      await connection.query(
        'INSERT INTO admin_users (username, password, email, role) VALUES (?, ?, ?, ?)',
        [adminUsername, hashedPass, adminEmail, 'admin']
      );
      console.log(`✅ Default admin created: ${adminUsername} (${adminEmail})`);
    } else {
      await connection.query(
        'UPDATE admin_users SET password = ?, email = ? WHERE username = ?',
        [hashedPass, adminEmail, adminUsername]
      );
      console.log(`✅ Admin password updated from env: ${adminUsername}`);
    }

    // 2. Create products table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        slug VARCHAR(191) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(150) NOT NULL,
        category_slug VARCHAR(150) NOT NULL,
        \`desc\` TEXT,
        description TEXT,
        specs TEXT,
        image VARCHAR(500),
        is_bestseller TINYINT(1) DEFAULT 0,
        is_best_seller TINYINT(1) DEFAULT 0,
        is_featured TINYINT(1) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
    `);

    // Ensure columns exist even if table was created previously with slightly different schema
    try { await connection.query('ALTER TABLE products ADD COLUMN `desc` TEXT'); } catch (e) {}
    try { await connection.query('ALTER TABLE products ADD COLUMN description TEXT'); } catch (e) {}
    try { await connection.query('ALTER TABLE products ADD COLUMN category_slug VARCHAR(150)'); } catch (e) {}
    try { await connection.query('ALTER TABLE products ADD COLUMN is_bestseller TINYINT(1) DEFAULT 0'); } catch (e) {}
    try { await connection.query('ALTER TABLE products ADD COLUMN is_best_seller TINYINT(1) DEFAULT 0'); } catch (e) {}
    try { await connection.query('ALTER TABLE products ADD COLUMN is_featured TINYINT(1) DEFAULT 0'); } catch (e) {}

    // Sync 24 authentic products into MySQL database table
    for (const p of memoryStore.products) {
      await connection.query(
        `INSERT INTO products (slug, title, category, category_slug, \`desc\`, specs, image, is_bestseller, is_featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           title=VALUES(title),
           category=VALUES(category),
           category_slug=VALUES(category_slug),
           \`desc\`=VALUES(\`desc\`),
           specs=VALUES(specs),
           image=VALUES(image),
           is_bestseller=VALUES(is_bestseller),
           is_featured=VALUES(is_featured);`,
        [p.slug, p.title, p.category, p.categorySlug, p.desc, p.specs, p.image, p.isBestSeller ? 1 : 0, p.isFeatured ? 1 : 0]
      );
    }
    console.log(`✅ Seeded ${memoryStore.products.length} authentic ASMAS Trading products into MySQL DB.`);

    // 3. Create inquiries table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id INT AUTO_INCREMENT PRIMARY KEY,
        type ENUM('product','random') DEFAULT 'product',
        product_id VARCHAR(100),
        product_name VARCHAR(255),
        customer_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(100) NOT NULL,
        country VARCHAR(100) DEFAULT 'Oman',
        quantity VARCHAR(100),
        subject VARCHAR(255),
        message TEXT NOT NULL,
        status ENUM('new','contacted','closed','Pending') DEFAULT 'new',
        whatsapp_sent TINYINT(1) DEFAULT 0,
        email_sent TINYINT(1) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    try { await connection.query('ALTER TABLE inquiries ADD COLUMN whatsapp_sent TINYINT(1) DEFAULT 0'); } catch (e) {}
    try { await connection.query('ALTER TABLE inquiries ADD COLUMN email_sent TINYINT(1) DEFAULT 0'); } catch (e) {}
    try { await connection.query("ALTER TABLE inquiries MODIFY COLUMN status ENUM('new','contacted','closed','Pending') DEFAULT 'new'"); } catch (e) {}
    console.log('✅ Inquiries table synced.');
  } catch (error) {
    console.error('❌ Error initializing database:', error);
  } finally {
    if (connection) {
      connection.release();
    }
  }
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  initDb()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('❌ Seed failed:', err);
      process.exit(1);
    });
}
