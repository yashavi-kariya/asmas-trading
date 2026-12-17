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

// Helper: Generate Direct WhatsApp URL for Inquiry
function generateWhatsAppLink(inquiry) {
  const { type, productName, customerName, phone, country, quantity, subject, message } = inquiry;
  let text = '';

  if (type === 'product') {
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

// POST Submit Inquiry (Product or Random)
export async function createInquiry(req, res) {
  try {
    const { type, productId, productName, customerName, email, phone, country, quantity, subject, message } = req.body;

    if (!customerName || !email || !phone || !message) {
      return res.status(400).json({ success: false, message: 'Customer name, email, phone, and message are required' });
    }

    const inquiryType = type === 'random' ? 'random' : 'product';

    // 1. Send Outgoing Email Notification to Admin via Nodemailer
    let emailSent = false;
    const transporter = createTransporter();

    if (transporter) {
      const fromEmail = process.env.MAIL_FROM || process.env.MAIL_USER || process.env.SMTP_USER;
      const adminRecipient = process.env.ADMIN_EMAIL || 'omanops@asmastrade.com';

      const emailSubject = inquiryType === 'product'
        ? `[NEW PRODUCT INQUIRY] ${productName || 'Industrial Item'} - ${customerName}`
        : `[GENERAL INQUIRY] ${subject || 'Customer Message'} - ${customerName}`;

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px; border: 1px solid #0F4C81; border-radius: 12px; background-color: #ffffff;">
          <div style="background-color: #0F4C81; padding: 16px; border-radius: 8px; text-align: center; color: white;">
            <h2 style="margin: 0; color: #C9A76A; font-family: sans-serif;">ASMAS TRADING LLC</h2>
            <p style="margin: 4px 0 0 0; font-size: 12px; opacity: 0.9;">New Online Inquiry Received</p>
          </div>

          <div style="padding: 20px 0;">
            <p style="font-size: 15px; color: #0F4C81; font-weight: bold;">Inquiry Details:</p>
            <table style="width: 100%; border-collapse: collapse; font-size: 13px; line-height: 1.6;">
              <tr><td style="padding: 6px 0; width: 140px; color: #666;">Type:</td><td style="font-weight: bold; text-transform: uppercase;">${inquiryType}</td></tr>
              ${productName ? `<tr><td style="padding: 6px 0; color: #666;">Product:</td><td style="font-weight: bold; color: #0F4C81;">${productName}</td></tr>` : ''}
              ${quantity ? `<tr><td style="padding: 6px 0; color: #666;">Quantity:</td><td>${quantity}</td></tr>` : ''}
              ${subject ? `<tr><td style="padding: 6px 0; color: #666;">Subject:</td><td>${subject}</td></tr>` : ''}
              <tr><td style="padding: 6px 0; color: #666;">Customer Name:</td><td>${customerName}</td></tr>
              <tr><td style="padding: 6px 0; color: #666;">Email:</td><td><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding: 6px 0; color: #666;">Phone:</td><td><a href="tel:${phone}">${phone}</a></td></tr>
              <tr><td style="padding: 6px 0; color: #666;">Country:</td><td>${country || 'Oman'}</td></tr>
            </table>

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
      productName,
      customerName,
      phone,
      country,
      quantity,
      subject,
      message
    });

    if (isConnected && pool) {
      const [result] = await pool.query(
        `INSERT INTO inquiries (type, product_id, product_name, customer_name, email, phone, country, quantity, subject, message, status, whatsapp_sent, email_sent)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', 1, ?)`,
        [inquiryType, productId || null, productName || null, customerName, email, phone, country || 'Oman', quantity || null, subject || null, message, emailSent ? 1 : 0]
      );

      return res.status(201).json({
        success: true,
        message: 'Inquiry submitted successfully',
        inquiryId: result.insertId,
        type: inquiryType,
        emailSent,
        whatsappUrl
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      type: inquiryType,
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
    return res.json({ success: true, count: rows.length, data: rows });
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
