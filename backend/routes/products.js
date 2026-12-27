const express = require('express');
const router = express.Router();

const Product = require('../models/product');
const { protect, adminOnly } = require('../middleware/auth');

// =====================================
// Get All Products
// GET /api/products
// =====================================

router.get('/', async (req, res) => {
  try {
    const products = await Product.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products
    });

  } catch (error) {
    console.error('Fetch Products Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch products'
    });
  }
});

// =====================================
// Get Single Product
// GET /api/products/:id
// =====================================

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      product
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Invalid product ID'
    });
  }
});

// =====================================
// Add Product (Admin Only)
// POST /api/products
// =====================================

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, price, image, category, description } = req.body;

    if (!title || price === undefined || !image) {
      return res.status(400).json({
        success: false,
        message: 'Title, price and image are required'
      });
    }

    const product = await Product.create({
      title,
      price,
      image,
      category,
      description
    });

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      product
    });

  } catch (error) {
    console.error('Add Product Error:', error.message);

    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// =====================================
// Update Product (Admin Only)
// PUT /api/products/:id
// =====================================

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { title, price, image, category, description, isAvailable } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        title,
        price,
        image,
        category,
        description,
        isAvailable
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product
    });

  } catch (error) {
    console.error('Update Product Error:', error.message);

    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// =====================================
// Delete Product (Admin Only)
// DELETE /api/products/:id
// =====================================

router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });

  } catch (error) {
    console.error('Delete Product Error:', error.message);

    res.status(400).json({
      success: false,
      message: 'Invalid product ID'
    });
  }
});

module.exports = router;