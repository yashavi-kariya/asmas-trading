import { pool, isConnected } from '../config/db.js';
import nodemailer from 'nodemailer';

const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || '96890598909';

// Helper: Setup Nodemailer Transporter supporting MAIL_* and SMTP_* variables
function createTransporter() {
  const host = process.env.MAIL_HOST || process.env.SMTP_HOST;
  const port = process.env.MAIL_PORT || process.env.SMTP_PORT || '465';
  const user = process.env.MAIL_USER || process.env.SMTP_USER;
  const pass = process.env.MAIL_PASS || process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  const portNum = parseInt(port, 10);
  return nodemailer.createTransport({
    host,
    port: portNum,
    secure: portNum === 465,
    auth: {
      user,
      pass
    }
  });
}

// Helper: Normalize multi-item RFQ line items
function normalizeInquiryItems(rawItems) {
  if (!Array.isArray(rawItems)) return [];
  return rawItems
    .filter((item) => item && (item.productName || item.name || item.productId))
    .map((item) => ({
      productId: String(item.productId || item.id || item.slug || ''),
      productName: String(item.productName || item.name || 'Industrial Item').trim(),
      sku: item.sku ? String(item.sku).trim() : '',
      quantity: Math.max(1, parseInt(item.quantity, 10) || 1),
      notes: item.notes ? String(item.notes).trim() : ''
    }));
}

// Helper: Generate Direct WhatsApp URL for Inquiry
function generateWhatsAppLink(inquiry) {
  const { type, productName, customerName, phone, country, quantity, subject, message, items } = inquiry;
  let text = '';

  if (Array.isArray(items) && items.length > 0) {
    const itemsBlock = items
      .map((item, idx) => {
        const skuText = item.sku ? ` [${item.sku}]` : '';
        const noteText = item.notes ? ` — ${item.notes}` : '';
        return `${idx + 1}. ${item.productName}${skuText} × ${item.quantity}${noteText}`;
      })
      .join('\n');

    text = `*MULTI-ITEM RFQ - ASMAS TRADING*\n\n` +
      `📦 *Requested Items (${items.length}):*\n${itemsBlock}\n\n` +
      `👤 *Customer Name:* ${customerName}\n` +
      `📞 *Phone:* ${phone}\n` +
      `🌍 *Country:* ${country || 'Oman'}\n\n` +
      `💬 *Message:* ${message}`;
  } else if (type === 'product') {
    text = `*PRODUCT INQUIRY - ASMAS TRADING*\n\n` +
      `📦 *Product:* ${productName || 'N/A'}\n` +
      `👤 *Customer Name:* ${customerName}\n` +
      `📞 *Phone:* ${phone}\n` +
      `🌍 *Country:* ${country || 'Oman'}\n` +
      `🔢 *Quantity:* ${quantity || '1'}\n\n` +
      `💬 *Message:* ${message}`;
  } else {
    text = `*GENERAL INQUIRY - ASMAS TRADING*\n\n` +
      `👤 *Customer Name:* ${customerName}\n` +
      `📌 *Subject:* ${subject || 'General Inquiry'}\n` +
      `📞 *Phone:* ${phone}\n` +
      `🌍 *Country:* ${country || 'Oman'}\n\n` +
      `💬 *Message:* ${message}`;
  }

  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
}

// POST Submit Inquiry (Product, Multi-Item RFQ, or Random)
export async function createInquiry(req, res) {
  try {
    const { type, productId, productName, customerName, email, phone, country, quantity, subject, message, items: rawItems } = req.body;

    if (!customerName || !email || !phone || !message) {
      return res.status(400).json({ success: false, message: 'Customer name, email, phone, and message are required' });
    }

    const items = normalizeInquiryItems(rawItems);
    const hasItems = items.length > 0;
    const inquiryType = hasItems ? 'product' : (type === 'random' ? 'random' : 'product');

    const totalUnits = hasItems ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;
    const resolvedProductId = hasItems
      ? items.map((item) => item.productId || item.sku).filter(Boolean).join(', ')
      : (productId || null);
    const resolvedProductName = hasItems
      ? (items.length === 1
          ? items[0].productName
          : `${items.length} Products (${items[0].productName}${items.length > 1 ? ` +${items.length - 1} more` : ''})`)
      : (productName || null);
    const resolvedQuantity = hasItems
      ? `${items.length} item${items.length > 1 ? 's' : ''} (${totalUnits} units)`
      : (quantity || null);
    const itemsJson = hasItems ? JSON.stringify(items) : null;

    // 1. Send Outgoing Email Notification to Admin via Nodemailer
    let emailSent = false;
    const transporter = createTransporter();

    if (transporter) {
      const fromEmail = process.env.MAIL_FROM || process.env.MAIL_USER || process.env.SMTP_USER;
      const adminRecipient = process.env.ADMIN_EMAIL || 'omanops@asmastrade.com';

      const emailSubject = hasItems
        ? `[MULTI-ITEM RFQ (${items.length} Items)] ${customerName}`
        : inquiryType === 'product'
          ? `[NEW PRODUCT INQUIRY] ${resolvedProductName || 'Industrial Item'} - ${customerName}`
          : `[GENERAL INQUIRY] ${subject || 'Customer Message'} - ${customerName}`;

      const itemsTableHtml = hasItems
        ? `
          <div style="margin-top: 14px;">
            <strong style="color: #0F4C81; font-size: 12px; text-transform: uppercase;">Requested Items (${items.length}):</strong>
            <table style="width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 12px;">
              <thead>
                <tr style="background-color: #0F4C81; color: #ffffff; text-align: left;">
                  <th style="padding: 8px;">Product</th>
                  <th style="padding: 8px;">SKU</th>
                  <th style="padding: 8px; text-align: right;">Qty</th>
                </tr>
              </thead>
              <tbody>
                ${items.map((item) => `
                  <tr style="border-bottom: 1px solid #e2e8f0;">
                    <td style="padding: 8px; font-weight: bold; color: #0F4C81;">
                      ${item.productName}
                      ${item.notes ? `<div style="font-weight: normal; color: #64748b; font-size: 11px;">Note: ${item.notes}</div>` : ''}
                    </td>
                    <td style="padding: 8px; color: #475569;">${item.sku || '—'}</td>
                    <td style="padding: 8px; text-align: right; font-weight: bold;">${item.quantity}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `
        : '';

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px; border: 1px solid #0F4C81; border-radius: 12px; background-color: #ffffff;">
          <div style="background-color: #0F4C81; padding: 16px; border-radius: 8px; text-align: center; color: white;">
            <h2 style="margin: 0; color: #C9A76A; font-family: sans-serif;">ASMAS TRADING LLC</h2>
            <p style="margin: 4px 0 0 0; font-size: 12px; opacity: 0.9;">New Online Inquiry Received</p>
          </div>

          <div style="padding: 20px 0;">
            <p style="font-size: 15px; color: #0F4C81; font-weight: bold;">Inquiry Details:</p>
            <table style="width: 100%; border-collapse: collapse; font-size: 13px; line-height: 1.6;">
              <tr><td style="padding: 6px 0; width: 140px; color: #666;">Type:</td><td style="font-weight: bold; text-transform: uppercase;">${hasItems ? 'MULTI-ITEM RFQ' : inquiryType}</td></tr>
              ${!hasItems && resolvedProductName ? `<tr><td style="padding: 6px 0; color: #666;">Product:</td><td style="font-weight: bold; color: #0F4C81;">${resolvedProductName}</td></tr>` : ''}
              ${resolvedQuantity ? `<tr><td style="padding: 6px 0; color: #666;">Quantity:</td><td>${resolvedQuantity}</td></tr>` : ''}
              ${subject ? `<tr><td style="padding: 6px 0; color: #666;">Subject:</td><td>${subject}</td></tr>` : ''}
              <tr><td style="padding: 6px 0; color: #666;">Customer Name:</td><td>${customerName}</td></tr>
              <tr><td style="padding: 6px 0; color: #666;">Email:</td><td><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding: 6px 0; color: #666;">Phone:</td><td><a href="tel:${phone}">${phone}</a></td></tr>
              <tr><td style="padding: 6px 0; color: #666;">Country:</td><td>${country || 'Oman'}</td></tr>
            </table>

            ${itemsTableHtml}

            <div style="margin-top: 16px; background-color: #F8FAFC; padding: 14px; border-left: 4px solid #C9A76A; border-radius: 4px;">
              <strong style="color: #0F4C81; font-size: 12px; text-transform: uppercase;">Message:</strong>
              <p style="margin: 6px 0 0 0; font-size: 13px; color: #333; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
        </div>
      `;

      try {
        await transporter.sendMail({
          from: `"ASMAS Web Inquiries" <${fromEmail}>`,
          to: adminRecipient,
          replyTo: email,
          subject: emailSubject,
          html: htmlBody
        });
        emailSent = true;
      } catch (mailErr) {
        console.warn('⚠️ SMTP Email Notification could not be delivered:', mailErr.message);
      }
    }

    const whatsappUrl = generateWhatsAppLink({
      type: inquiryType,
      productName: resolvedProductName,
      customerName,
      phone,
      country,
      quantity: resolvedQuantity,
      subject,
      message,
      items
    });

    if (isConnected && pool) {
      const [result] = await pool.query(
        `INSERT INTO inquiries (type, product_id, product_name, customer_name, email, phone, country, quantity, items_json, subject, message, status, whatsapp_sent, email_sent)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', 1, ?)`,
        [inquiryType, resolvedProductId, resolvedProductName, customerName, email, phone, country || 'Oman', resolvedQuantity, itemsJson, subject || null, message, emailSent ? 1 : 0]
      );

      return res.status(201).json({
        success: true,
        message: 'Inquiry submitted successfully',
        inquiryId: result.insertId,
        type: inquiryType,
        itemsCount: items.length,
        emailSent,
        whatsappUrl
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      type: inquiryType,
      itemsCount: items.length,
      emailSent,
      whatsappUrl
    });
  } catch (err) {
    console.error('Error creating inquiry:', err.message);
    res.status(500).json({ success: false, message: 'Failed to submit inquiry' });
  }
}

// GET list of inquiries for Admin
export async function getInquiries(req, res) {
  try {
    const { type, status } = req.query;

    if (!isConnected || !pool) {
      return res.status(503).json({ success: false, message: 'Database service unavailable' });
    }

    let query = 'SELECT * FROM inquiries WHERE 1=1';
    const params = [];

    if (type && ['product', 'random'].includes(type)) {
      query += ' AND type = ?';
      params.push(type);
    }
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    query += ' ORDER BY created_at DESC';

    const [rows] = await pool.query(query, params);
    const formatted = rows.map((row) => {
      let items = [];
      if (row.items_json) {
        try {
          const parsed = JSON.parse(row.items_json);
          if (Array.isArray(parsed)) items = parsed;
        } catch {
          items = [];
        }
      }
      return { ...row, items };
    });
    return res.json({ success: true, count: formatted.length, data: formatted });
  } catch (err) {
    console.error('Error fetching inquiries:', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch inquiries' });
  }
}

// PUT Update Inquiry Status (Admin)
export async function updateInquiryStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['new', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    if (!isConnected || !pool) {
      return res.status(503).json({ success: false, message: 'Database service unavailable' });
    }

    await pool.query('UPDATE inquiries SET status = ? WHERE id = ?', [status, id]);
    return res.json({ success: true, message: 'Inquiry status updated' });
  } catch (err) {
    console.error('Error updating inquiry status:', err.message);
    res.status(500).json({ success: false, message: 'Failed to update inquiry status' });
  }
}

// DELETE Inquiry (Admin)
export async function deleteInquiry(req, res) {
  try {
    const { id } = req.params;

    if (!isConnected || !pool) {
      return res.status(503).json({ success: false, message: 'Database service unavailable' });
    }

    await pool.query('DELETE FROM inquiries WHERE id = ?', [id]);
    return res.json({ success: true, message: 'Inquiry deleted' });
  } catch (err) {
    console.error('Error deleting inquiry:', err.message);
    res.status(500).json({ success: false, message: 'Failed to delete inquiry' });
  }
}

// POST Admin Reply directly to customer email
export async function replyToInquiry(req, res) {
  try {
    const { id } = req.params;
    const { replyMessage, subject } = req.body;

    if (!replyMessage) {
      return res.status(400).json({ success: false, message: 'Reply message is required' });
    }

    if (!isConnected || !pool) {
      return res.status(503).json({ success: false, message: 'Database service unavailable' });
    }

    const [rows] = await pool.query('SELECT * FROM inquiries WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }

    const inquiry = rows[0];
    const transporter = createTransporter();
    let emailSent = false;

    if (transporter) {
      const fromEmail = process.env.MAIL_FROM || process.env.MAIL_USER || process.env.SMTP_USER;
      const emailSubject = subject || `[ASMAS Trading] Response regarding your ${inquiry.type === 'product' ? (inquiry.product_name || 'product inquiry') : 'inquiry'}`;

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px; border: 1px solid #0F4C81; border-radius: 12px; background-color: #ffffff;">
          <div style="background-color: #0F4C81; padding: 16px; border-radius: 8px; text-align: center; color: white;">
            <h2 style="margin: 0; color: #C9A76A; font-family: sans-serif;">ASMAS TRADING LLC</h2>
            <p style="margin: 4px 0 0 0; font-size: 12px; opacity: 0.9;">Industrial Trading & Petroleum Sampling Solutions</p>
          </div>

          <div style="padding: 20px 0;">
            <p>Dear <strong>${inquiry.customer_name}</strong>,</p>
            <p>Thank you for contacting ASMAS Trading LLC. Below is our response to your inquiry:</p>

            <div style="background-color: #F8FAFC; padding: 16px; border-left: 4px solid #0F4C81; border-radius: 4px; margin: 16px 0;">
              <p style="margin: 0; font-size: 14px; color: #111827; white-space: pre-wrap;">${replyMessage}</p>
            </div>

            <div style="background-color: #FFFDF9; border: 1px solid #E2E8F0; padding: 12px; border-radius: 6px; font-size: 12px; color: #666;">
              <strong>Your Original Request:</strong><br/>
              <em>"${inquiry.message}"</em>
            </div>
          </div>

          <div style="border-top: 1px solid #E2E8F0; padding-top: 16px; font-size: 11px; color: #888; text-align: center;">
            <p>ASMAS Trading LLC | Sultanate of Oman & GCC Region</p>
            <p>Email: ${process.env.ADMIN_EMAIL || 'omanops@asmastrade.com'} | WhatsApp: +${WHATSAPP_NUMBER}</p>
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: `"ASMAS Support Team" <${fromEmail}>`,
        to: inquiry.email,
        subject: emailSubject,
        html: htmlBody
      });
      emailSent = true;
    }

    // Update status to 'contacted'
    await pool.query("UPDATE inquiries SET status = 'contacted' WHERE id = ?", [id]);

    return res.json({
      success: true,
      message: emailSent ? 'Email reply sent successfully to customer' : 'Status updated to contacted',
      emailSent
    });
  } catch (err) {
    console.error('Error replying to inquiry:', err.message);
    res.status(500).json({ success: false, message: 'Failed to send reply email: ' + err.message });
  }
}
