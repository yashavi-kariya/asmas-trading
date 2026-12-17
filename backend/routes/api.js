import express from 'express';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import { createInquiry, getInquiries, updateInquiryStatus, deleteInquiry, replyToInquiry } from '../controllers/inquiryController.js';
import { adminLogin, verifyAdminSession, requireAdminAuth } from '../controllers/authController.js';

const router = express.Router();

// Public Authentication
router.post('/admin/login', adminLogin);

// Protected Admin Session Verification
router.get('/admin/verify', requireAdminAuth, verifyAdminSession);
router.get('/admin/me', requireAdminAuth, verifyAdminSession);

// Public Product Catalog Routes
router.get('/products', getProducts);
router.get('/products/:id', getProductById);

// Protected Admin Product Management
router.post('/products', requireAdminAuth, createProduct);
router.put('/products/:id', requireAdminAuth, updateProduct);
router.delete('/products/:id', requireAdminAuth, deleteProduct);

// Public Customer Inquiry Submission
router.post('/inquiries', createInquiry);

// Protected Admin Inquiry Management
router.get('/inquiries', requireAdminAuth, getInquiries);
router.post('/inquiries/:id/reply', requireAdminAuth, replyToInquiry);
router.put('/inquiries/:id/status', requireAdminAuth, updateInquiryStatus);
router.delete('/inquiries/:id', requireAdminAuth, deleteInquiry);

export default router;
