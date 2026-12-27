
const express = require('express');
const router = express.Router();

const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/auth');

// =====================================
// Get All Users (Admin Only)
// GET /api/users
// =====================================

router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    console.error('Fetch Users Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch users'
    });
  }
});

module.exports = router;
