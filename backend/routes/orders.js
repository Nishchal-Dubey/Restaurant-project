
const express = require('express');
const router = express.Router();

const Order = require('../models/order');
const { protect, adminOnly } = require('../middleware/auth');

// =====================================
// Create New Order
// POST /api/orders
// Customer only (authenticated)
// =====================================

router.post('/', protect, async (req, res) => {
  try {
    const {
      name,
      phone,
      address,
      cart,
      payment
    } = req.body;

    // Validate required fields
    if (
      !name ||
      !phone ||
      !address ||
      !Array.isArray(cart) ||
      cart.length === 0 ||
      !payment
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields.'
      });
    }

    if (!['cod', 'online'].includes(payment)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment method.'
      });
    }

    // Validate and normalize cart items
    const normalizedCart = [];

    for (const item of cart) {
      if (
        !item.title ||
        typeof item.title !== 'string' ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) < 1
      ) {
        return res.status(400).json({
          success: false,
          message: 'Invalid cart item details.'
        });
      }

      // Convert price such as ₹250 into a number
      const price = Number(
        String(item.price).replace(/[^\d.]/g, '')
      );

      if (!Number.isFinite(price) || price < 0) {
        return res.status(400).json({
          success: false,
          message: 'Invalid product price.'
        });
      }

      normalizedCart.push({
        id: item.id,
        title: item.title.trim(),
        image: item.image || '',
        price,
        quantity: Number(item.quantity)
      });
    }

    // Calculate total on the backend
    const calculatedTotal = normalizedCart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Create order using authenticated user's ID
    const newOrder = await Order.create({
      user: req.user._id,
      name: name.trim(),
      email: req.user.email,
      phone: phone.trim(),
      address: address.trim(),
      cart: normalizedCart,
      total: calculatedTotal,
      payment,
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully.',
      order: newOrder
    });

  } catch (error) {
    console.error('Create Order Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Order creation failed.'
    });
  }
});

// =====================================
// Get Logged-in Customer Orders
// GET /api/orders/my-orders
// =====================================

router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    console.error('Customer Orders Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch your orders.'
    });
  }
});

// =====================================
// Get All Orders
// GET /api/orders
// Admin only
// =====================================

router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    console.error('Admin Orders Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders.'
    });
  }
});

module.exports = router;
