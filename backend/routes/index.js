
const express = require('express');
const router = express.Router();

// Backend API status
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Restaurant Backend API is running',
    status: 'OK'
  });
});

module.exports = router;
