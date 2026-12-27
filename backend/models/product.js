const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: 0
    },

    image: {
      type: String,
      required: [true, 'Product image is required'],
      trim: true
    },

    category: {
      type: String,
      trim: true,
      default: 'Food'
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ''
    },

    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Product', productSchema);