
const express = require('express');
const router = express.Router();

const Message = require('../models/message');
const { protect, adminOnly } = require('../middleware/auth');

// =====================================
// Send Message
// POST /api/messages
// Public route
// =====================================

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Validate required fields
    if (
      !name ||
      !email ||
      !phone ||
      !message ||
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof phone !== 'string' ||
      typeof message !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields.'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.'
      });
    }

    if (
      name.trim().length < 2 ||
      message.trim().length < 5 ||
      message.trim().length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter valid name and message details.'
      });
    }

    const newMessage = await Message.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      message: message.trim()
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully!'
    });

  } catch (error) {
    console.error('Send Message Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to send message.'
    });
  }
});

// =====================================
// Get All Messages
// GET /api/messages
// Admin only
// =====================================

router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const messages = await Message.find()
      .sort({ createdAt: -1 });

    // Return array to maintain frontend compatibility
    res.status(200).json(messages);

  } catch (error) {
    console.error('Fetch Messages Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch messages.'
    });
  }
});

module.exports = router;
