const express = require('express');
const router = express.Router();
const { createCheckoutSession } = require('../controllers/orderController');
const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Specific routes MUST come before /:id, or Express will treat "myorders" as an :id value
router.get('/myorders', protect, getMyOrders);
router.get('/', protect, authorize('admin'), getAllOrders);
router.post('/', protect, createOrder);
router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, authorize('admin'), updateOrderStatus);


router.post('/:id/create-checkout-session', protect, createCheckoutSession);

module.exports = router;